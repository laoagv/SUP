import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Фиксит баг Vite 8 с зависанием IPv6/localhost в Firefox
  },

})
