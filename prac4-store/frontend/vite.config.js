// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    port: 5010,           // ← твой новый порт (можно любой свободный, например 4000, 8080 и т.д.)
    open: true,           // автоматически открывать браузер при запуске (опционально)
  },
})