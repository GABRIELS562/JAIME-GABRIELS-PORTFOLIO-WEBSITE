/** Reads the rules for every path (`/*`) from a Cloudflare `_headers` file. */
export function readGlobalHeaders(file: string): Record<string, string> {
  const lines = file.split('\n')
  const start = lines.indexOf('/*')
  if (start === -1) throw new Error('public/_headers has no "/*" rule')
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((line) => !line.startsWith('  '))
  return Object.fromEntries(
    rest.slice(0, end === -1 ? undefined : end).map((line) => {
      const colon = line.indexOf(':')
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    }),
  )
}
