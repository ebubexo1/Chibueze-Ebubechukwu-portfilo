import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The real contact function lives in `api/contact.js` and runs on Vercel.
// Locally, answer it the way an unconfigured deployment would, so the client
// takes the same code path and dev consoles stay clean.
function contactStub() {
  const handler = (req, res) => {
    res.statusCode = 503
    res.setHeader('Content-Type', 'application/json')
    res.end(
      JSON.stringify({
        error: 'Direct sending runs on Vercel. Set VITE_API_URL or the EmailJS keys to test locally.',
        code: 'not_configured',
      })
    )
  }

  return {
    name: 'contact-stub',
    configureServer(server) {
      server.middlewares.use('/api/contact', handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/contact', handler)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), contactStub()],
})
