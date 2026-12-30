import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://maxaltena.com',
  integrations: [react()],
  image: { domains: ['avatars.githubusercontent.com'] },
  vite: { plugins: [tailwindcss()] }
})
