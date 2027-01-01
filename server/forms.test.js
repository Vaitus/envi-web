import { afterAll, beforeEach, expect, spyOn, test } from 'bun:test'
import { handleApi } from './api.js'

let calls = []
let brevoStatus = 201
const brevo = Bun.serve({
  port: 0,
  async fetch(request) {
    calls.push({ path: new URL(request.url).pathname, key: request.headers.get('api-key'), body: await request.json() })
    return Response.json({}, { status: brevoStatus })
  },
})
const logged = spyOn(console, 'error').mockImplementation(() => {})

const env = {
  BREVO_API_URL: brevo.url.origin,
  BREVO_API_KEY: 'test-key',
  MAIL_FROM: 'web@example.com',
  MAIL_TO: 'inbox@example.com',
  BREVO_NEWSLETTER_LIST_ID: '4',
  BREVO_CONFIRM_TEMPLATE_ID: '7',
  SITE_URL: 'https://example.com',
}
const contact = { name: 'Jana', email: 'jana@example.com', phone: '', message: 'Dobrý den', course: '' }

function post(path, body, { settings = env, type = 'application/json' } = {}) {
  const request = new Request(`https://example.com${path}`, {
    method: 'POST',
    headers: { 'content-type': type },
    body: JSON.stringify(body),
  })
  return handleApi(request, settings)
}

beforeEach(() => {
  calls = []
  brevoStatus = 201
  logged.mockClear()
})
afterAll(() => {
  brevo.stop(true)
  logged.mockRestore()
})

test('contact message goes to the inbox and replies go to the sender', async () => {
  const response = await post('/api/contact', { ...contact, phone: '123' })
  expect(response.status).toBe(200)
  expect(calls).toEqual([{
    path: '/smtp/email',
    key: 'test-key',
    body: {
      sender: { name: 'Envi web', email: 'web@example.com' },
      to: [{ email: 'inbox@example.com' }],
      replyTo: { email: 'jana@example.com', name: 'Jana' },
      subject: 'Dotaz z webu: Jana',
      textContent: 'Dobrý den\n\nJméno: Jana\nEmail: jana@example.com\nTelefon: 123',
    },
  }])
})

test('course is in the subject, on one line', async () => {
  await post('/api/contact', { ...contact, course: 'Základy\r\nodpadů' })
  expect(calls[0].body.subject).toBe('Zájem o školení: Základy odpadů')
})

test('newsletter asks Brevo for a confirmed sign-up', async () => {
  const response = await post('/api/newsletter', { email: 'jana@example.com' })
  expect(response.status).toBe(200)
  expect(calls[0].path).toBe('/contacts/doubleOptinConfirmation')
  expect(calls[0].body).toEqual({
    email: 'jana@example.com',
    includeListIds: [4],
    templateId: 7,
    redirectionUrl: 'https://example.com/newsletter-potvrzen',
  })
})

test('invalid submissions are rejected without sending', async () => {
  const responses = await Promise.all([
    post('/api/contact', { ...contact, message: ' ' }),
    post('/api/contact', { ...contact, email: 'jana' }),
    post('/api/contact', { ...contact, message: 'x'.repeat(5001) }),
    post('/api/contact', null),
    post('/api/contact', contact, { type: 'text/plain' }),
    post('/api/newsletter', { email: 'a@example.com, b@example.com' }),
  ])
  expect(responses.map((r) => r.status)).toEqual([400, 400, 400, 400, 400, 400])
  expect(calls).toEqual([])
})

test('bots that fill the hidden field are dropped', async () => {
  expect((await post('/api/contact', { ...contact, website: 'x' })).status).toBe(200)
  expect((await post('/api/newsletter', { email: 'a@example.com', website: 'x' })).status).toBe(200)
  expect(calls).toEqual([])
})

test('a Brevo error or missing settings is reported as a failure', async () => {
  brevoStatus = 400
  expect((await post('/api/contact', contact)).status).toBe(502)
  expect((await post('/api/newsletter', { email: 'a@example.com' }, { settings: {} })).status).toBe(502)
  expect(logged).toHaveBeenCalledTimes(2)
})

test('unknown paths and methods answer 404', async () => {
  expect((await post('/api/nope', {})).status).toBe(404)
  expect((await handleApi(new Request('https://example.com/api/contact'), env)).status).toBe(404)
})
