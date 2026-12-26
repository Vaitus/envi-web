// Handlers for paid course orders. GoPay keeps the orders, so there is no database.
// Settings come in as `env`, see "Platby přes GoPay" in README.md.
import { findCourse } from '../src/data/courses.js'
import { sendToInbox } from './forms.js'
import { createPayment, getPayment } from './gopay.js'

const REQUIRED_SETTINGS = ['GOPAY_GOID', 'GOPAY_CLIENT_ID', 'GOPAY_CLIENT_SECRET', 'SITE_URL']
const PAYMENT_ID = /^\d{1,20}$/

const error = (status, code) => Response.json({ error: code }, { status })
const text = (value) => (typeof value === 'string' ? value.trim().slice(0, 200) : '')

function parsePhone(value) {
  const phone = text(value).replace(/[\s()-]/g, '').replace(/^00/, '+')
  if (/^\d{9}$/.test(phone)) return `+420${phone}`
  return /^\+\d{8,15}$/.test(phone) ? phone : null
}

async function createOrder(request, env) {
  const body = await request.json().catch(() => null)
  const course = findCourse(body?.course)
  if (!course?.price) return error(400, 'invalid_course')

  const contact = {
    first_name: text(body.firstName),
    last_name: text(body.lastName),
    email: text(body.email),
  }
  if (!contact.first_name || !contact.last_name) return error(400, 'invalid_name')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return error(400, 'invalid_email')
  if (text(body.phone)) {
    contact.phone_number = parsePhone(body.phone)
    if (!contact.phone_number) return error(400, 'invalid_phone')
  }

  const orderNumber = `ENVI-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`
  const payment = await createPayment(env, { orderNumber, course, contact })
  if (!payment.gw_url) throw new Error(`GoPay created no gateway URL for ${orderNumber}`)
  return Response.json({ gatewayUrl: payment.gw_url })
}

const paymentId = (request) => {
  const id = new URL(request.url).searchParams.get('id') ?? ''
  return PAYMENT_ID.test(id) ? id : null
}

async function orderStatus(request, env) {
  const id = paymentId(request)
  if (!id) return error(400, 'invalid_id')
  const { state } = await getPayment(env, id)
  return Response.json({ state })
}

// GoPay sends only the payment id, so the state is always read back from GoPay.
async function paymentChanged(request, env) {
  const id = paymentId(request)
  if (!id) return error(400, 'invalid_id')
  const { state, order_number, order_description, amount, payer } = await getPayment(env, id)
  console.log(`GoPay payment ${id}, order ${order_number}: ${state}`)

  if (state === 'PAID') {
    const { first_name = '', last_name = '', email, phone_number } = payer?.contact ?? {}
    const name = `${first_name} ${last_name}`.trim()
    await sendToInbox(env, {
      subject: `Zaplacená objednávka: ${order_description ?? order_number}`,
      text: [
        `Školení: ${order_description ?? ''}`,
        `Zaplaceno: ${amount / 100} Kč`,
        `Jméno: ${name}`,
        `Email: ${email ?? ''}`,
        ...(phone_number ? [`Telefon: ${phone_number}`] : []),
        `Objednávka: ${order_number}`,
        `Platba GoPay: ${id}`,
      ].join('\n'),
      ...(email && { replyTo: { email, ...(name && { name }) } }),
    })
  }
  return new Response('OK')
}

const guarded = (handler) => async (request, env) => {
  const missing = REQUIRED_SETTINGS.filter((name) => !env[name])
  if (missing.length) {
    console.error(`Missing settings: ${missing.join(', ')}`)
    return error(503, 'payments_unavailable')
  }
  try {
    return await handler(request, env)
  } catch (cause) {
    console.error(cause)
    return error(502, 'gateway_error')
  }
}

export const handleCreateOrder = guarded(createOrder)
export const handleOrderStatus = guarded(orderStatus)
export const handleGopayNotification = guarded(paymentChanged)
