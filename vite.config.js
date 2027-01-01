import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Phaser is one large chunk; it is lazy-loaded, so the title screen stays light.
  build: { chunkSizeWarningLimit: 1600 }
})
