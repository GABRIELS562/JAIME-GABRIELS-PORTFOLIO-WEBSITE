// Writes the rendered pages into dist/, so the text is there before (and
// without) JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const DIST = new URL('../dist/', import.meta.url)
const SERVER_BUILD = new URL('../dist-ssr/', import.meta.url)
const PLACEHOLDER = '<!--app-->'

const { pages } = await import(new URL('entry-server.js', SERVER_BUILD).href)

for (const [file, render] of Object.entries(pages)) {
  const page = new URL(file, DIST)
  const template = await readFile(page, 'utf8')
  if (!template.includes(PLACEHOLDER)) throw new Error(`${PLACEHOLDER} not found in dist/${file}`)
  await writeFile(page, template.replace(PLACEHOLDER, () => render()))
  console.log(`Prerendered dist/${file}`)
}
await rm(SERVER_BUILD, { recursive: true })
