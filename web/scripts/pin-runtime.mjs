import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

// Regenerate after reviewing an update of the pinned npm package.
const root = import.meta.resolve('pyodide/package.json')
const { version } = JSON.parse(readFileSync(new URL(root), 'utf8'))
const files = ['pyodide.mjs', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']
const assets = files.map(name => {
  const bytes = readFileSync(new URL(name, root))
  return { name, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') }
})
const manifest = { base: `https://cdn.jsdelivr.net/npm/pyodide@${version}/`, assets }
writeFileSync(new URL('../src/pyodide-manifest.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n')
