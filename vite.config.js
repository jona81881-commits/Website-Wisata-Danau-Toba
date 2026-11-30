import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Harus sama persis dengan nama repository GitHub
  base: '/Website-Wisata-Danau-Toba/',
  plugins: [react(), tailwindcss()],
})