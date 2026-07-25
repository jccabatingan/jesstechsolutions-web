import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change "base" below to match your GitHub repository name.
// Example: if your repo is github.com/yourname/jesstech-website,
// base should be '/jesstech-website/'
export default defineConfig({
  plugins: [react()],
  base: '/jesstech-solutions/',
})
