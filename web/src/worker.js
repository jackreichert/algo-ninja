// Keep the size cap in step with MAX_ARGUMENT_TEXT in practice/examples/call.ts.
function rejectExample(example) {
  const entry = example && example.entry
  const args = example && example.args
  if (typeof entry !== 'string' || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(entry))
    throw new Error('Example entry is not a function name.')
  if (!Array.isArray(args) || args.length > 8) throw new Error('Example arguments are not a list.')
  let size = 0
  const pending = [...args]
  while (pending.length) {
    const value = pending.pop()
    if (typeof value === 'string') size += value.length
    else if (typeof value === 'number') {
      if (!Number.isFinite(value)) throw new Error('Example arguments must be JSON data.')
      size += 8
    } else if (typeof value === 'boolean' || value === null) size += 4
    else if (Array.isArray(value)) {
      pending.push(...value)
      size += 2
    } else throw new Error('Example arguments must be JSON data.')
    if (size > 120000) throw new Error('Example arguments are too large.')
  }
  return {entry, args}
}

function exampleText(value) {
  if (value === undefined) return 'None'
  if (value === null) return 'null'
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    const text = String(value)
    return text.length > 4096 ? text.slice(0, 4096) + '…' : text
  }
  if (value && typeof value.toJs === 'function') {
    const plain = value.toJs()
    if (typeof value.destroy === 'function') value.destroy()
    return exampleText(plain)
  }
  try {
    const text = JSON.stringify(value)
    if (typeof text !== 'string') return '[Unprintable]'
    return text.length > 4096 ? text.slice(0, 4096) + '…' : text
  } catch {
    return '[Unprintable]'
  }
}

self.onmessage = async ({data, ports}) => {
  self.onmessage = null
  const post = ports[0].postMessage.bind(ports[0])
  let seq = 0, bytes = 0, truncated = false
  function emit(channel, text, testId, caseIndex) {
    if (truncated) return
    const payload = {type:'output', channel, text:String(text), testId, caseIndex, seq}
    bytes += new TextEncoder().encode(JSON.stringify(payload)).byteLength
    if (seq >= 500 || bytes > 65536) {
      truncated = true
      post({type:'truncated'})
      return
    }
    seq++
    post(payload)
  }
  try {
    // Fail closed if the worker did not inherit the opaque frame's connection policy.
    if (self.origin !== 'null' || await fetch('data:text/plain,probe').then(()=>true,()=>false))
      throw new Error('Worker isolation check failed')
    const ready = () => post({type:'running'})
    if (data.example != null && data.tests == null) {
      const example = rejectExample(data.example)
      const value = await executeExample(data.source, example, data.assets, emit, ready)
      post({type:'example', value: exampleText(value)})
    } else if (data.tests != null && data.example == null) {
      const rows = await execute(data.source, data.tests, data.assets, emit, ready)
      post({type:'result', rows})
    } else throw new Error('Runner request must be a suite or one example.')
  } catch (error) {
    post({type:'error',line:learnerLine(error),syntax:error instanceof SyntaxError,message:String(error).slice(0,8192)})
  }
}
