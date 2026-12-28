// Fails when what the page needs up front grows past its budget (gzipped).
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'

const KB = 1000
const BUDGETS = [
  { name: 'JavaScript', pattern: /<(?:script|link)[^>]+(?:src|href)="(\/[^"]+\.js)"/g, limit: 100 * KB },
  { name: 'CSS', pattern: /<link[^>]+href="(\/[^"]+\.css)"/g, limit: 15 * KB },
]

const dist = new URL('../dist/', import.meta.url)
const html = await readFile(new URL('index.html', dist), 'utf8')

for (const { name, pattern, limit } of BUDGETS) {
  const files = [...html.matchAll(pattern)].map(([, path]) => path.slice(1))
  if (files.length === 0) throw new Error(`No ${name} found in dist/index.html`)
  const sizes = await Promise.all(files.map(async (file) => gzipSync(await readFile(new URL(file, dist))).length))
  const total = sizes.reduce((sum, size) => sum + size, 0)
  console.log(`${name}: ${(total / KB).toFixed(1)} KB of ${limit / KB} KB`)
  if (total > limit) process.exitCode = 1
}
