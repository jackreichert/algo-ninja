import {setTimeout as delay} from 'node:timers/promises'

export async function waitForRevision(site, sha, pause = delay) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw Error('Expected a full commit SHA')
  for (let attempt = 1; attempt <= 5; attempt++) {
    const response = await fetch(site, {
      redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10000),
    })
    const html = await response.text()
    if (response.status !== 404 && !response.ok) throw Error('Published HTML returned HTTP ' + response.status)
    const revision = html.match(/<meta name="algo-ninja-revision" content="([a-f0-9]{40})">/)?.[1]
    if (response.ok && revision === sha) return
    const observed = response.ok ? revision ?? 'missing revision' : 'HTTP 404'
    if (attempt === 5) throw Error('Deployment mismatch after five probes. Received ' + observed)
    console.log('Waiting for deployment. Received', observed)
    await pause(10000)
  }
}

export function assetStage(url) {
  const path = new URL(url).pathname
  if (/\/runtime\/|pyodide|python_stdlib/.test(path)) return 'Python runtime'
  if (/\/system-designs\/|studio-canvas/.test(path)) return 'Studio assets'
  return 'Site assets'
}

// A cancelled navigation is normal. Cloudflare injects its analytics beacon, and the page policy blocks that other site.
export function ignoredRequestFailure(reason, url, siteOrigin) {
  if (reason.includes('ERR_ABORTED')) return true
  const blocked = reason === 'csp' || reason.includes('BLOCKED_BY_CSP')
  return blocked && new URL(url).origin !== siteOrigin
}
