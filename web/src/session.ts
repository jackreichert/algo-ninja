import type {ConsoleLine} from './ui/console/model'
import worker from './worker.js?raw'
import js from './javascript-worker.js?raw'
import py from './python-worker.js?raw'
import {runnerFields} from './practice/examples/call'
import {preparePython} from './python'
import {validResults, type Result} from './protocol'

export type Language = 'js'|'py'
export type Update = {
  phase: string
  rows?: Result[]
  error?: string
  startup?: number
  elapsed?: number
  mode?: 'suite' | 'example'
  value?: string
}
const channels = ['log','warn','error','info','table','stdout','stderr']
type Job =
  | {kind:'suite', tests:string, ids:string[]}
  | {kind:'example', entry:string, args:unknown[]}

export function run(suite:{tests:string, ids:string[], caseIds?:string[]}, lang:Language, source:string, update:(s:Update)=>void, log:(line:ConsoleLine)=>void) {
  // Native test IDs also identify checks that have no standalone public input.
  // Never infer a case from assertion text, timing, or the order of log messages.
  const order = suite.caseIds ?? suite.ids
  const positions = new Map(order.map((name, index) => [name, index]))
  return launch(lang, source, {kind:'suite', tests:suite.tests, ids:suite.ids}, next => {
    if (!next.rows) return update(next)
    const rows = next.rows.map(row => {
      const index = positions.get(row.id)!
      const actual = row.checks?.find(check => check.index === index)?.actual
      return {...row, checks: [{index, passed: row.passed, actual}]}
    })
    update({...next, rows})
  }, line => {
    if (typeof line === 'string') return log(line)
    log({...line, caseIndex: positions.get(line.group)})
  })
}

export function runExample(example:{entry:string, args:unknown[]}, lang:Language, source:string, update:(s:Update)=>void, log:(line:ConsoleLine)=>void) {
  return launch(lang, source, {kind:'example', entry:example.entry, args:example.args}, update, log)
}

function launch(lang:Language, source:string, job:Job, update:(s:Update)=>void, log:(line:ConsoleLine)=>void) {
  const start=performance.now(), id=crypto.randomUUID()
  const frame=document.createElement('iframe')
  frame.hidden=true
  frame.sandbox.add('allow-scripts')
  frame.src=import.meta.env.BASE_URL+lang+'.html'
  const {port1,port2}=new MessageChannel()
  const abort=new AbortController()
  let running=0, seq=0, sent=false
  let deadline=window.setTimeout(()=>end('Startup timed out'),30000)
  const ids = job.kind==='suite' ? job.ids : []
  function end(phase:string, error?:string, rows?:Result[], value?:string) {
    if(abort.signal.aborted) return
    abort.abort()
    clearTimeout(deadline)
    window.removeEventListener('message',connect)
    port1.close()
    frame.remove()
    update({
      phase, error, rows, mode:job.kind,
      ...(value === undefined ? {} : {value}),
      startup:running ? running-start : undefined,
      elapsed:running ? performance.now()-running : undefined,
    })
  }
  function connect(e:MessageEvent) {
    if(e.origin!=='null'||e.source!==frame.contentWindow||e.data!=='dojo-ready') return
    window.removeEventListener('message',connect)
    frame.contentWindow!.postMessage('connect','*',[port2])
  }
  port1.onmessage=async ({data})=>{
    if(abort.signal.aborted) return
    if(data?.type==='connected' && !sent) {
      sent=true
      try {
        const assets=lang==='py' ? await preparePython(abort.signal) : {}
        if(abort.signal.aborted) return
        const adapter=(lang==='py'?py:js).replace(/^export /gm,'')
        const fields=runnerFields(job)
        port1.postMessage({id, source, workerText:adapter+'\n'+worker, assets, ...fields}, Object.values(assets))
      } catch(e) {end('Startup error', String(e))}
      return
    }
    if(data?.id!==id) return
    switch(data.type) {
      case 'running':
        if(running) return
        running=performance.now()
        clearTimeout(deadline)
        deadline=window.setTimeout(()=>end('Timed out'),3000)
        update({phase:'Running', mode:job.kind})
        break
      case 'output':
        if(data.seq!==seq || seq>=500 || !channels.includes(data.channel) ||
          typeof data.text!=='string' || data.text.length>65536 ||
          (data.testId!=null && !ids.includes(data.testId))) return
        seq++
        const stream=data.channel==='stdout'||data.channel==='stderr'
        log({
          group: data.testId ?? (job.kind === 'example' ? 'example' : 'setup'),
          channel: data.channel,
          text: data.text + (stream ? '' : '\n'),
          caseIndex: data.testId && Number.isSafeInteger(data.caseIndex) && data.caseIndex >= 0
            ? data.caseIndex : undefined,
        })
        break
      case 'truncated':
        log(job.kind==='example' ? 'Output limit reached.' : 'Output limit reached. Tests continue.')
        break
      case 'timeout': end('Timed out'); break
      case 'error': end(running?'Run error':'Startup error', String(data.message).slice(0,8192)); break
      case 'result':
        if(job.kind!=='suite' || !running || !validResults(data.rows, ids)) return end('Invalid test results')
        end(data.rows.every((r:Result)=>r.passed)?'Passed':'Failed', undefined, data.rows)
        break
      case 'example':
        if(job.kind!=='example' || !running || typeof data.value!=='string' || data.value.length>8192)
          return end('Run error', 'The example result was not usable.')
        end('Example', undefined, undefined, data.value)
        break
    }
  }
  update({phase:lang==='py'?'Starting Python':'Starting JavaScript', mode:job.kind})
  window.addEventListener('message', connect)
  document.body.append(frame)
  return ()=>end('Stopped')
}
