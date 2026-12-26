// Client for the GoPay REST API: https://doc.gopay.com/

const SANDBOX_URL = 'https://gw.sandbox.gopay.com/api'

async function request(env, path, init) {
  const response = await fetch(`${env.GOPAY_API_URL || SANDBOX_URL}${path}`, {
    ...init,
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) {
    throw new Error(`GoPay ${path} returned ${response.status}: ${await response.text()}`)
  }
  return response.json()
}

async function getToken(env) {
  const { access_token } = await request(env, '/oauth2/token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Basic ${btoa(`${env.GOPAY_CLIENT_ID}:${env.GOPAY_CLIENT_SECRET}`)}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials&scope=payment-all',
  })
  return access_token
}

export async function createPayment(env, { orderNumber, course, contact }) {
  const amount = course.price * 100 // GoPay counts in haléře
  return request(env, '/payments/payment', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${await getToken(env)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      payer: { contact },
      target: { type: 'ACCOUNT', goid: Number(env.GOPAY_GOID) },
      amount,
      currency: 'CZK',
      order_number: orderNumber,
      order_description: course.title,
      items: [{ name: course.title, amount, count: 1 }],
      callback: {
        return_url: `${env.SITE_URL}/objednavka/stav`,
        notification_url: `${env.SITE_URL}/api/gopay/notify`,
      },
      lang: 'CS',
    }),
  })
}

export async function getPayment(env, id) {
  return request(env, `/payments/payment/${id}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${await getToken(env)}`,
    },
  })
}
