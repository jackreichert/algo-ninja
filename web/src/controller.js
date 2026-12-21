// This frame never evaluates a worksheet. Only the embedding site gets a port.
const site = new URL(location.href).origin
if (parent !== window && origin === 'null') {
  addEventListener('message', function handshake(event) {
    if (event.source !== parent || event.origin !== site || !event.ports[0]) return
    removeEventListener('message', handshake)
    const port = event.ports[0]
    port.onmessage = ({data}) => {
      port.onmessage = null
      run(port, data)
    }
    port.postMessage({type:'connected'})
  })
  parent.postMessage('dojo-ready',site)
}

function run(port, {workerText, source, assets, tests, example, id}) {
  if ((example == null) === (tests == null)) {
    port.postMessage({type:'error', id, message:'Runner request must be a suite or one example.'})
    port.close()
    return
  }
  const url = URL.createObjectURL(new Blob([workerText], {type:'text/javascript'}))
  let worker
  try {
    worker = new Worker(url)
  } catch {
    URL.revokeObjectURL(url)
    port.postMessage({type:'error',id,message:'Worker blocked by browser policy.'})
    port.close()
    return
  }
  const {port1, port2} = new MessageChannel()
  const send = event => port.postMessage({...event, id})
  let running = false, lines = 0, bytes = 0, closed = false, timer
  function cleanup() {
    closed = true
    clearTimeout(timer)
    worker.terminate()
    URL.revokeObjectURL(url)
    port1.close()
  }
  function finish(event) {
    if (closed) return
    cleanup()
    send(event)
    port.close()
  }
  addEventListener('pagehide',cleanup,{once:true})
  worker.onerror = () => finish({type:'error',message:'Worker could not run under the sandbox policy.'})
  port1.onmessage = ({data}) => {
    if (closed) return
    if (data.type === 'running' && !running) {
      running = true
      timer = setTimeout(() => finish({type:'timeout'}),2000)
      send({type:'running'})
    } else if (data.type === 'output' && running) {
      if (data.seq !== lines || typeof data.text !== 'string') return
      bytes += new TextEncoder().encode(data.text).byteLength
      if (++lines <= 500 && bytes <= 65536) send(data)
    } else if (data.type === 'truncated') send({type:'truncated'})
    else if (data.type === 'result' || data.type === 'error' || data.type === 'example') finish(data)
  }
  const payload = example == null ? {source, tests, assets} : {source, example, assets}
  worker.postMessage(payload, [port2,...Object.values(assets)])
}
