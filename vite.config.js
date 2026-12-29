import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Le navigateur ne parle qu'à Vite, qui relaie les appels vers le back-end NestJS.
    proxy: { '/api': process.env.API_TARGET ?? 'http://localhost:3000' },
  },
  build: {
    // MUI + Framer Motion forment un socle commun d'environ 650 kB (non compressé).
    chunkSizeWarningLimit: 800,
  },
})
