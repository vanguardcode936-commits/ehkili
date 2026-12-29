import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function firebaseConfig(): Plugin {
  return {
    name: 'firebase-config',
    configureServer(server) {
      const send = (_req: unknown, res: { setHeader: (name: string, value: string) => void; end: (body: string) => void }) => {
        const apiKey = process.env.FIREBASE_API_KEY?.trim() ?? ''
        const authDomain = process.env.FIREBASE_AUTH_DOMAIN?.trim() ?? ''
        const projectId = process.env.FIREBASE_PROJECT_ID?.trim() ?? ''
        const appId = process.env.FIREBASE_APP_ID?.trim() ?? ''
        const body = apiKey && authDomain && projectId && appId
          ? { configured: true, apiKey, authDomain, projectId, appId }
          : { configured: false }
        res.setHeader('content-type', 'application/json')
        res.setHeader('cache-control', 'no-store')
        res.end(JSON.stringify(body))
      }
      server.middlewares.use('/api/firebase-config', send)
      server.middlewares.use('/firebase-config.json', send)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), firebaseConfig()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
})
