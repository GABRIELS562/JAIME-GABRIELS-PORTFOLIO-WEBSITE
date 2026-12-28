// Writes the rendered page into dist/index.html, so the text is there before
// (and without) JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const PAGE = new URL('../dist/index.html', import.meta.url)
const SERVER_BUILD = new URL('../dist-ssr/', import.meta.url)
const PLACEHOLDER = '<!--app-->'

const { render } = await import(new URL('entry-server.js', SERVER_BUILD).href)
const template = await readFile(PAGE, 'utf8')
if (!template.includes(PLACEHOLDER)) throw new Error(`${PLACEHOLDER} not found in dist/index.html`)

await writeFile(PAGE, template.replace(PLACEHOLDER, () => render()))
await rm(SERVER_BUILD, { recursive: true })
console.log('Prerendered dist/index.html')
