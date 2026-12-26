// Cloudflare Pages sends every /api request here.
import { handleApi } from '../../server/api.js'

export const onRequest = ({ request, env }) => handleApi(request, env)
