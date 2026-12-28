// Draws the share image and icons from the content file and favicon.svg.
// Run `npm run images` after changing the name, title or story line.
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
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
const inter = (await read('src/assets/fonts/inter-latin.woff2')).toString('base64')
const { person, hero } = content

const shareImage = `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}); font-weight: 400 650 }
  * { margin: 0; box-sizing: border-box }
  body { width: 1200px; height: 630px; padding: 76px 80px; background: #0f172a; color: #f1f5f9; font-family: Inter; display: flex; flex-direction: column }
  h1 { font-size: 136px; line-height: .95; font-weight: 620; letter-spacing: -.045em; margin-left: -6px }
  h2 { margin-top: 30px; font-size: 42px; font-weight: 500; color: #22d3ee }
  p { margin-top: 38px; font-size: 36px; line-height: 1.35; max-width: 900px; text-wrap: balance }
  svg { margin-top: auto; display: block }
</style><h1>${person.name}</h1><h2>${person.title}</h2><p>${hero.story}</p>
<svg width="1040" height="44" fill="none" stroke-width="4" stroke-linecap="round">
  <path d="M8 22H690" stroke="#06b6d4"/><path d="M750 22H1032" stroke="#475569"/>
  <g fill="#06b6d4"><circle cx="10" cy="22" r="10"/><circle cx="180" cy="22" r="10"/><circle cx="350" cy="22" r="10"/><circle cx="520" cy="22" r="10"/></g>
  <path d="M720 4v36M700 4h40M700 40h40" stroke="#f59e0b" stroke-width="6"/>
  <g fill="#0f172a" stroke="#64748b"><circle cx="860" cy="22" r="10"/><circle cx="1028" cy="22" r="10"/></g>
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
