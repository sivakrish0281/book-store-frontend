import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    host: "localhost",
    port: 8600,
    proxy: {
      '/api': {
        target: 'http://localhost:8601',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/api/, '/api/v1'),
      },
    },
  },
})
