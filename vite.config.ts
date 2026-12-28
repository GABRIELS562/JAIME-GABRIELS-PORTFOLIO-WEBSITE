import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { content } from './src/content.ts'
import { renderHead } from './src/lib/head.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'site-head',
      transformIndexHtml: (html) => html.replace('<!--site-head-->', renderHead(content)),
    },
  ],
  // Fonts must stay files: an inlined data: font would need a looser CSP.
  build: { assetsInlineLimit: 0 },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/test-setup.ts'],
  },
})
