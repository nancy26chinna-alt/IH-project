import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Allow access from local network devices (mobile, tablet, etc.)
  server: {
    host: true,          // bind to 0.0.0.0
    port: 5173,
    strictPort: true,
  },
  plugins: [react(), tailwindcss()],
})
