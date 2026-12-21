import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {blankDraft, evaluate, parseDraft} from '../model/index.mjs'

// Built from exercise requirements without loading the reference or its fixtures.
// Each route starts at a client, traverses an API and calls the application
// service. Reverse that call or unplug the named component, leaving nodes in place.
const cases = [
  ['01-algoexpert', 'route-3', 'worker', [
    'service read database', 'service write database', 'service call worker', 'worker write database']],
  ['02-reddit-api', 'route-2', 'search-index', [
    'service write database', 'service read database', 'service write search-index', 'service read search-index']],
  ['03-typeahead', 'route-1', 'cache', [
    'service write object-store', 'service read cache', 'scheduler schedule worker', 'worker write cache']],
  ['04-news-feed', 'route-2', 'replica', [
    'service write database', 'database replicate replica', 'service read replica']],
  ['05-tinder', 'route-1', 'geo-index', [
    'service write geo-index', 'service read geo-index', 'service write database', 'service read database']],
  ['06-slack', 'route-3', 'queue', [
    'service write database', 'service read database', 'service enqueue queue', 'queue dequeue worker']],
  ['07-google-drive', 'route-4', 'object-store', [
    'service write object-store', 'service read object-store', 'service write database', 'service read database']],
  ['08-netflix', 'route-2', 'object-store', [
    'service read database', 'service write database', 'service read object-store']],
  ['09-twitch', 'route-1', 'cache', [
    'service write cache', 'client call cdn', 'cdn read cache', 'service publish stream',
    'stream deliver worker', 'worker write database', 'service read database']],
  ['10-click-aggregation', 'route-2', 'stream', [
    'service publish stream', 'stream deliver worker', 'worker write database', 'service read database',
    'scheduler call api2', 'api2 call worker2', 'worker2 read database']],
  ['11-airbnb', 'route-3', 'external-provider', [
    'service read database', 'service write database', 'service send external-provider',
    'external-provider callback api2', 'api2 write database']],
  ['12-uber', 'route-4', 'external-provider', [
    'service write geo-index', 'service read geo-index', 'service write database', 'service send external-provider']],
  ['13-amazon', 'route-3', 'external-provider', [
    'service read database', 'service write database', 'service send external-provider',
    'scheduler call service2', 'service2 write database']],
  ['14-stockbroker', 'route-1', 'database', [
    'service write database', 'service send external-provider', 'external-provider callback api2',
    'api2 write database', 'scheduler call service2', 'service2 send external-provider']],
  ['15-rate-limiter', 'shared-refill', 'service', [
    'client call api2', 'api2 call service', 'client call api3', 'api3 call service'], {
    service: {role: 'budget', refillPerSecond: 600, burstTokens: 1200},
    api: {refillPerSecond: 120, burstTokens: 250}, api2: {refillPerSecond: 180, burstTokens: 350},
    api3: {refillPerSecond: 300, burstTokens: 600},
  }],
  ['16-notifications', 'delivery-urgent', 'external-provider', [
    'client call api urgent', 'client call api bulk', 'api enqueue queue urgent', 'queue dequeue worker urgent',
    'worker fail queue3 urgent', 'worker call service urgent', 'service send external-provider urgent',
    'api enqueue queue2 bulk', 'queue2 dequeue worker2 bulk', 'worker2 fail queue3 bulk',
    'worker2 call service2 bulk', 'service2 send external-provider bulk',
  ], {
    api: {role: 'ingress'}, queue: {lane: 'urgent', budgetPerSecond: 600}, queue2: {lane: 'bulk', budgetPerSecond: 1400},
    queue3: {role: 'dead-letter'}, worker: {lane: 'urgent', attemptLimit: 2}, worker2: {lane: 'bulk', attemptLimit: 4},
  }],
  ['17-authorization', 'route-2', 'database', [
    'service read database', 'service write database']],
  ['18-code-deployment', 'route-2', 'object-store', [
    'service write object-store', 'service read object-store', 'service read database', 'service write database']],
  ['19-tenant-migration', 'route-1', 'database', [
    'service write database', 'database relay worker', 'worker write database2', 'scheduler schedule worker2',
    'worker2 read database', 'worker2 write database2']],
  ['20-regional-recovery', 'route-2', 'replica', [
    'service write database', 'database replicate replica', 'service read replica']],
]

for (const [name, ruleId, required, paths, config = {}] of cases) {
  const read = file => JSON.parse(readFileSync(new URL('../../../system-designs/' + name + '/' + file, import.meta.url)))
  const exercise = read('exercise.json')
  const rubric = read('rubric.json')
  const routes = name === '16-notifications' ? paths : ['client call api', 'api call service', ...paths]
  // A second service could itself be a synchronous runner or live delivery
  // handler. Use a second API so it cannot substitute for the removed worker.
  const application = ['01-algoexpert', '06-slack'].includes(name) ? 'api2' : 'service'
  const edges = routes.map((path, i) => {
    const route = path.replace('service', application)
    const [from, operation, to, traffic] = route.split(' ')
    return {id: 'e' + i, from, operation, to, ...(traffic && {traffic})}
  })
  const nodes = [...new Set(edges.flatMap(e => [e.from, e.to]))].map(id =>
    ({id, type: id.replace(/\d+$/, ''), label: id, config: config[id] ?? {}}))

  function review(connections) {
    const graph = {...blankDraft(exercise.id), nodes, edges: connections}
    const parsed = parseDraft(graph, {exercise})
    assert(parsed.ok, JSON.stringify(parsed.errors))
    const result = evaluate(graph, rubric)
    assert(result.ok, JSON.stringify(result.errors))
    return result.findings
  }

  test(name + ' accepts the independent design', () => {
    for (const item of review(edges)) {
      const predicate = rubric.rules.find(rule => rule.id === item.ruleId).predicate
      assert.equal(item.status, ['discuss', 'recordedEvidence'].includes(predicate) ? 'Discuss' : 'Met', item.ruleId)
    }
  })
  const start = name === '16-notifications' ? 'worker' : 'api'
  const reversed = edges.map(e => e.from === start && e.to === application ? {...e, from: e.to, to: e.from} : e)
  const disconnected = edges.filter(e => e.from !== required && e.to !== required)
  for (const [kind, variant] of [['reversed call', reversed], ['disconnected ' + required, disconnected]]) {
    test(name + ' rejects ' + kind + ' for ' + ruleId, () => {
      assert.notDeepEqual(variant, edges)
      assert.equal(review(variant).find(item => item.ruleId === ruleId).status, 'Gap')
    })
  }
}

test('a failed request sent to a repair queue is not a normal run path', () => {
  const read = file => JSON.parse(readFileSync(new URL('../../../system-designs/01-algoexpert/' + file, import.meta.url)))
  const graph = {
    ...blankDraft('algoexpert'),
    nodes: ['client', 'api', 'queue', 'worker'].map(type => ({id: type, type, label: type, config: {}})),
    edges: [
      {id: 'request', from: 'client', operation: 'call', to: 'api'},
      {id: 'repair', from: 'api', operation: 'fail', to: 'queue'},
      {id: 'drain', from: 'queue', operation: 'dequeue', to: 'worker'},
    ],
  }
  assert(parseDraft(graph, {exercise: read('exercise.json')}).ok)
  const status = () => evaluate(graph, read('rubric.json')).findings.find(row => row.ruleId === 'route-3').status
  assert.equal(status(), 'Gap')
  graph.edges[1].operation = 'enqueue'
  assert.equal(status(), 'Met')
})
