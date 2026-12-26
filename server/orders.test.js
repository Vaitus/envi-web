import { afterAll, beforeEach, expect, spyOn, test } from 'bun:test'
import { handleApi } from './api.js'

let created
let emails
let emailStatus
let state
const gopay = Bun.serve({
  port: 0,
  routes: {
    '/oauth2/token': {
      POST: async (req) => {
        const valid = req.headers.get('authorization') === `Basic ${btoa('client:secret')}`
        return valid ? Response.json({ access_token: 'token' }) : new Response('denied', { status: 403 })
      },
    },
    '/payments/payment': {
      POST: async (req) => {
        expect(req.headers.get('authorization')).toBe('Bearer token')
        created = await req.json()
        return Response.json({ id: 123, state: 'CREATED', gw_url: 'https://gw.example/pay' })
      },
    },
    '/payments/payment/:id': (req) =>
      Response.json({
        id: Number(req.params.id),
        order_number: 'ENVI-1',
        order_description: 'Základy',
        amount: 250000,
        state,
        payer: { contact: { first_name: 'Jan', last_name: 'Novák', email: 'jan@example.cz' } },
      }),
    '/smtp/email': {
      POST: async (req) => {
        emails.push(await req.json())
        return Response.json({}, { status: emailStatus })
      },
    },
  },
})
const logs = ['log', 'error'].map((name) => spyOn(console, name).mockImplementation(() => {}))
afterAll(() => {
  gopay.stop(true)
  logs.forEach((log) => log.mockRestore())
})

const env = {
  GOPAY_API_URL: gopay.url.origin,
  GOPAY_GOID: '8123456789',
  GOPAY_CLIENT_ID: 'client',
  GOPAY_CLIENT_SECRET: 'secret',
  SITE_URL: 'https://envi.example',
  BREVO_API_URL: gopay.url.origin,
  BREVO_API_KEY: 'key',
  MAIL_FROM: 'web@example.com',
  MAIL_TO: 'inbox@example.com',
}
const order = { course: 'zaklady', firstName: 'Jan', lastName: 'Novák', email: 'jan@example.cz', phone: '123 456 789' }
const post = (body, settings = env) =>
  handleApi(new Request('https://envi.example/api/orders', { method: 'POST', body: JSON.stringify(body) }), settings)
const get = (path) => handleApi(new Request(`https://envi.example${path}`), env)

beforeEach(() => {
  created = undefined
  state = 'PAID'
  emails = []
  emailStatus = 201
})

test('creates a payment with the price from the server', async () => {
  const response = await post({ ...order, price: 1 })
  expect(await response.json()).toEqual({ gatewayUrl: 'https://gw.example/pay' })
  expect(created).toMatchObject({
    amount: 250000,
    currency: 'CZK',
    target: { type: 'ACCOUNT', goid: 8123456789 },
    payer: { contact: { first_name: 'Jan', last_name: 'Novák', email: 'jan@example.cz', phone_number: '+420123456789' } },
    callback: {
      return_url: 'https://envi.example/objednavka/stav',
      notification_url: 'https://envi.example/api/gopay/notify',
    },
  })
})

test.each([
  ['invalid_course', { course: 'konzultace' }],
  ['invalid_course', { course: 'neexistuje' }],
  ['invalid_name', { firstName: ' ' }],
  ['invalid_email', { email: 'jan' }],
  ['invalid_phone', { phone: '12' }],
])('rejects %s', async (code, change) => {
  const response = await post({ ...order, ...change })
  expect(response.status).toBe(400)
  expect(await response.json()).toEqual({ error: code })
  expect(created).toBeUndefined()
})

test('returns only the state of a payment', async () => {
  expect(await (await get('/api/orders?id=123')).json()).toEqual({ state: 'PAID' })
  expect((await get('/api/orders?id=abc')).status).toBe(400)
})

test('emails the inbox about a paid order', async () => {
  expect((await get('/api/gopay/notify?id=123')).status).toBe(200)
  expect(emails).toHaveLength(1)
  expect(emails[0]).toMatchObject({
    subject: 'Zaplacená objednávka: Základy',
    replyTo: { email: 'jan@example.cz', name: 'Jan Novák' },
  })
  expect(emails[0].textContent).toContain('Zaplaceno: 2500 Kč')
})

test('sends no email for an unpaid order or an invalid id', async () => {
  state = 'CANCELED'
  expect((await get('/api/gopay/notify?id=123')).status).toBe(200)
  expect((await get('/api/gopay/notify?id=../x')).status).toBe(400)
  expect(emails).toEqual([])
})

test('reports a failed order email as an error, so the notification is not confirmed', async () => {
  emailStatus = 500
  expect((await get('/api/gopay/notify?id=123')).status).toBe(502)
})

test('hides gateway errors and missing settings from the visitor', async () => {
  const denied = await post(order, { ...env, GOPAY_CLIENT_SECRET: 'wrong' })
  expect(denied.status).toBe(502)
  expect(await denied.json()).toEqual({ error: 'gateway_error' })
  expect((await post(order, {})).status).toBe(503)
})
