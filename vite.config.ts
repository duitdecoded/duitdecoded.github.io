import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH lets the same code run at the root (local, Vercel) or in a sub-folder
// such as GitHub Pages: https://<user>.github.io/duit-decoded-website/
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
