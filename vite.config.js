import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // MUI + Framer Motion forment un socle commun d'environ 650 kB (non compressé).
    chunkSizeWarningLimit: 800,
  },
})
