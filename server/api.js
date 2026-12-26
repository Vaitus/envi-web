import { handleContact, handleNewsletter } from './forms.js'

const routes = {
  'POST /api/contact': handleContact,
  'POST /api/newsletter': handleNewsletter,
}

export async function handleApi(request, env) {
  const handler = routes[`${request.method} ${new URL(request.url).pathname}`]
  return handler ? handler(request, env) : Response.json({ error: 'not_found' }, { status: 404 })
}
