import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Match the repo name exactly in "base"
export default defineConfig({
  plugins: [react()],
  base: "/jesstechsolutions-web/"
})

