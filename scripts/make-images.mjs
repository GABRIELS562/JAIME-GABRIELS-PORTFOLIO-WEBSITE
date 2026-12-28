// Draws the share image and icons from the content file and favicon.svg.
// Run `npm run images` after changing the name, title or story line.
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { createHash } from 'node:crypto'
import { tracePath } from '../src/chain/peaks.ts'
import { content } from '../src/content.ts'

const ROOT = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, ROOT))
const save = (name, bytes) => writeFile(new URL(`public/${name}`, ROOT), bytes)

const ICO_SIZE = 32
const ICONS = { 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 }

/** An .ico file is a 22-byte header around a PNG. */
function toIco(png) {
  const header = Buffer.alloc(22)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(1, 4) // one image
  header.writeUInt8(ICO_SIZE, 6)
  header.writeUInt8(ICO_SIZE, 7)
  header.writeUInt16LE(1, 10) // colour planes
  header.writeUInt16LE(32, 12) // bits per pixel
  header.writeUInt32LE(png.length, 14)
  header.writeUInt32LE(header.length, 18)
  return Buffer.concat([header, png])
}

const favicon = (await read('public/favicon.svg')).toString()
const font = (await read('src/assets/fonts/atkinson-next-latin.woff2')).toString('base64')
const { person, hero } = content

/** Four finished records and the closed gate, as on the page. */
const COLUMN = 200
const stages = ['commit', 'build', 'test', 'scan']
const peaks = stages.map((stage, index) => {
  const hash = createHash('sha256').update(stage).digest('hex')
  return `<path d="${tracePath(hash)}" transform="translate(${index * COLUMN} 0) scale(2 1.9)" vector-effect="non-scaling-stroke"/>`
})

const shareImage = `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Atkinson; src: url(data:font/woff2;base64,${font}); font-weight: 200 800 }
  * { margin: 0; box-sizing: border-box }
  body { width: 1200px; height: 630px; padding: 60px 72px 0; background: #dde5df; color: #14201b; font-family: Atkinson; display: flex; flex-direction: column }
  h1 { font-size: 112px; line-height: 1; font-weight: 800 }
  h2 { margin-top: 8px; font-size: 40px; font-weight: 700 }
  p { margin-top: 20px; font-size: 32px; line-height: 1.3; max-width: 1000px; text-wrap: balance }
  svg { margin: auto -72px 0; display: block; background: #f8faf8 }
</style><h1>${person.name}</h1><h2>${person.title}</h2><p>${hero.story}</p>
<svg width="1200" height="236" fill="none" stroke-width="4">
  <g transform="translate(0 20)" stroke="#14201b">${peaks.join('')}</g>
  <path d="M800 206H1200" stroke="#6f8278"/>
  <path d="M800 22V218M778 22h44M778 218h44" stroke="#f2a900" stroke-width="10"/>
</svg>`

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const draw = async (html, width, height) => {
    await page.setViewportSize({ width, height })
    await page.setContent(html)
    await page.evaluate('document.fonts.ready')
    return page.screenshot({ omitBackground: true })
  }
  const drawIcon = (size) =>
    draw(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${favicon}`, size, size)

  await save('og.png', await draw(shareImage, 1200, 630))
  for (const [name, size] of Object.entries(ICONS)) await save(name, await drawIcon(size))
  await save('favicon.ico', toIco(await drawIcon(ICO_SIZE)))
} finally {
  await browser.close()
}
