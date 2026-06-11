import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Use root base for Netlify deployment. Change if deploying to a subpath.
  base: '/'
})
