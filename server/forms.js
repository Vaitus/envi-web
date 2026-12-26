// Handlers for the contact and newsletter forms. Both deliver through Brevo.
// Settings come in as `env`, see "Formuláře" in README.md.

const BREVO_API = 'https://api.brevo.com/v3'
const EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/

function reply(status, error) {
  return Response.json(error ? { error } : { ok: true }, { status })
}

async function readFields(request) {
  // Requiring JSON makes browsers block submissions from other websites.
  if (!request.headers.get('content-type')?.startsWith('application/json')) return null
  try {
    const body = await request.json()
    if (typeof body !== 'object' || body === null) return null
    return (name) => (typeof body[name] === 'string' ? body[name].trim() : '')
  } catch {
    return null
  }
}

function requireSettings(env, names) {
  const missing = names.filter((name) => !env[name])
  if (missing.length) throw new Error(`Missing settings: ${missing.join(', ')}`)
}

async function callBrevo(env, path, body) {
  const response = await fetch((env.BREVO_API_URL || BREVO_API) + path, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) {
    throw new Error(`Brevo ${path} answered ${response.status}: ${await response.text()}`)
  }
}

// Emails the Envi inbox (MAIL_TO).
export async function sendToInbox(env, { subject, text, replyTo }) {
  requireSettings(env, ['BREVO_API_KEY', 'MAIL_FROM', 'MAIL_TO'])
  await callBrevo(env, '/smtp/email', {
    sender: { name: 'Envi web', email: env.MAIL_FROM },
    to: [{ email: env.MAIL_TO }],
    ...(replyTo && { replyTo }),
    subject: subject.replace(/\s+/g, ' '),
    textContent: text,
  })
}

async function deliver(send) {
  try {
    await send()
    return reply(200)
  } catch (error) {
    console.error(error)
    return reply(502, 'delivery_failed')
  }
}

export async function handleContact(request, env) {
  const field = await readFields(request)
  if (!field) return reply(400, 'invalid_request')
  // People never see this field, so only bots fill it in.
  if (field('website')) return reply(200)

  const [name, email, phone, message, course] = ['name', 'email', 'phone', 'message', 'course'].map(field)
  const valid =
    name && name.length <= 200 &&
    EMAIL.test(email) && email.length <= 254 &&
    phone.length <= 50 &&
    message && message.length <= 5000 &&
    course.length <= 200
  if (!valid) return reply(400, 'invalid_fields')

  return deliver(() =>
    sendToInbox(env, {
      subject: course ? `Zájem o školení: ${course}` : `Dotaz z webu: ${name}`,
      text: [message, '', `Jméno: ${name}`, `Email: ${email}`, ...(phone ? [`Telefon: ${phone}`] : [])].join('\n'),
      replyTo: { email, name },
    })
  )
}

// Brevo emails a confirmation link and adds the address to the list only after it is opened.
export async function handleNewsletter(request, env) {
  const field = await readFields(request)
  if (!field) return reply(400, 'invalid_request')
  if (field('website')) return reply(200)

  const email = field('email')
  if (!EMAIL.test(email) || email.length > 254) return reply(400, 'invalid_fields')

  return deliver(async () => {
    requireSettings(env, ['BREVO_API_KEY', 'BREVO_NEWSLETTER_LIST_ID', 'BREVO_CONFIRM_TEMPLATE_ID', 'SITE_URL'])
    await callBrevo(env, '/contacts/doubleOptinConfirmation', {
      email,
      includeListIds: [Number(env.BREVO_NEWSLETTER_LIST_ID)],
      templateId: Number(env.BREVO_CONFIRM_TEMPLATE_ID),
      redirectionUrl: new URL('/newsletter-potvrzen', env.SITE_URL).href,
    })
  })
}
