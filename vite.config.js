import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import orderHandler from './api/orders/create.js'

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    build: {
      // Hashed build output goes to /static so it can be cached as immutable without touching
      // the un-hashed files in public/assets (see vercel.json, public/_headers, public/.htaccess).
      assetsDir: 'static',
      rollupOptions: {
        output: {
          // Stable vendor chunks: they change rarely, so browsers keep them cached across deploys.
          manualChunks(id) {
            if (!id.includes('node_modules')) return
            if (/[\/]node_modules[\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run|cookie|set-cookie-parser|turbo-stream)[\/]/.test(id)) return 'react-vendor'
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
            if (id.includes('swiper')) return 'swiper'
          }
        }
      }
    },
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
