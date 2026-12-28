import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { content } from './src/content.ts'
import { renderHead, renderManifest, renderNotFoundHead, renderRobots, renderSitemap } from './src/lib/head.ts'
import { readGlobalHeaders } from './src/lib/headers.ts'

/** GitHub sets GITHUB_SHA; DEPLOY_BUILD is set only by the deploy workflow. */
const build = {
  sha: process.env.GITHUB_SHA ?? execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  // Set once by `npm run build`, so the HTML and the JavaScript agree.
  date: process.env.BUILD_DATE ?? new Date().toISOString(),
  isRelease: process.env.DEPLOY_BUILD === 'true',
}

/** Hiding a draft on the page is not enough: this keeps its text out of the JavaScript too. */
const dropUnfinishedText: Plugin = {
  name: 'drop-unfinished-text',
  apply: 'build',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/src/content.ts')) return null
    return { code: code.replace(/\b(todo|draft)\(\s*'(?:[^'\\]|\\.)*'/g, "$1(''"), map: null }
  },
}

const siteFiles: Plugin = {
  name: 'site-files',
  transformIndexHtml: (html, { path }) =>
    html.replace('<!--site-head-->', () => (path === '/404.html' ? renderNotFoundHead(content) : renderHead(content))),
  generateBundle() {
    if (this.environment.name !== 'client') return
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: renderRobots(content) })
    this.emitFile({ type: 'asset', fileName: 'site.webmanifest', source: renderManifest(content) })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap(content) })
  },
}

export default defineConfig({
  plugins: [dropUnfinishedText, react(), tailwindcss(), siteFiles],
  define: { __BUILD__: JSON.stringify(build) },
  build: {
    // Fonts must stay files: an inlined data: font would need a looser CSP.
    assetsInlineLimit: 0,
    rolldownOptions: { input: ['index.html', '404.html'] },
  },
  // The local preview sends the production headers, so tests run under the real CSP.
  preview: { headers: readGlobalHeaders(readFileSync('public/_headers', 'utf8')) },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/test-setup.ts'],
  },
})
