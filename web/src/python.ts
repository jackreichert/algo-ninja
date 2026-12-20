import manifest from './pyodide-manifest.json'

export async function preparePython(signal: AbortSignal): Promise<Record<string, ArrayBuffer>> {
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  const base = local ? `${import.meta.env.BASE_URL}runtime/` : manifest.base
  const assets = await Promise.all(manifest.assets.map(async ({ name, size, sha256 }) => {
    const response = await fetch(base + name, {
      // Parallel local tabs can collide writing the large Wasm response to disk.
      cache: local ? 'no-store' : 'default',
      signal, credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    })
    if (!response.ok) throw new Error(`Python download failed for ${name} (${response.status}). Retry.`)
    const bytes = await response.arrayBuffer()
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
    const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('')
    if (size !== bytes.byteLength || sha256 !== hash) {
      throw new Error(`Python integrity check failed for ${name}. Retry.`)
    }
    return [name, bytes] as const
  }))
  return Object.fromEntries(assets)
}
