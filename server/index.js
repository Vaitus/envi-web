// Runs the API locally. Bun loads the settings from .env.
import { handleApi } from './api.js'

const server = Bun.serve({
  port: process.env.PORT || 3000,
  fetch: (request) => handleApi(request, process.env),
})

console.log(`API: ${server.url}`)
