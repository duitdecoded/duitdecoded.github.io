import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH lets the same code run at the root (local, Vercel) or in a sub-folder
// such as a GitHub Pages project site: https://<user>.github.io/<repo>/ (set BASE_PATH=/<repo>/).
// The live site, https://duitdecoded.github.io/, is at the root, so no BASE_PATH is needed.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
