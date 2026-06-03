/* Vite build config. Sets the React plugin and base URL for GitHub Pages. */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/', // must match the GitHub repo name
})
