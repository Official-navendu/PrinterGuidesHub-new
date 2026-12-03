import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import orderHandler from './api/orders/create.js'

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'local-api-dev-server',
        configureServer(server) {
          // Order creation endpoint (/api/orders/create)
          server.middlewares.use('/api/orders/create', async (req, res) => {
            let body = ''
            req.on('data', chunk => { body += chunk })
            req.on('end', async () => {
              try {
                req.body = body ? JSON.parse(body) : {}
              } catch (e) {
                req.body = {}
              }
              const mockRes = {
                setHeader: (name, val) => res.setHeader(name, val),
                status: (code) => {
                  res.statusCode = code
                  return mockRes
                },
                json: (data) => {
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify(data))
                }
              }
              await orderHandler(req, mockRes)
            })
          })
        }
      }
    ]
  }
})
