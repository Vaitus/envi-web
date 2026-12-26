import { handleContact, handleNewsletter } from './forms.js'
import { handleCreateOrder, handleGopayNotification, handleOrderStatus } from './orders.js'

const routes = {
  'POST /api/contact': handleContact,
  'POST /api/newsletter': handleNewsletter,
  'POST /api/orders': handleCreateOrder,
  'GET /api/orders': handleOrderStatus,
  'GET /api/gopay/notify': handleGopayNotification,
}

export async function handleApi(request, env) {
  const handler = routes[`${request.method} ${new URL(request.url).pathname}`]
  return handler ? handler(request, env) : Response.json({ error: 'not_found' }, { status: 404 })
}
