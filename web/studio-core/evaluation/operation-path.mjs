import {componentType, knownOperation} from '../model/registry.mjs'
import {issue, unknownKeys} from '../model/safety.mjs'
import {evidenceOf} from './graph.mjs'

// A route alternates component choices and operation choices. '*' consumes one
// edge, '**' one or more. Each (node, position) is expanded once even in cycles.
function validRoute(route) {
  return Array.isArray(route) && route.length >= 3 && route.length <= 31 && route.length % 2 === 1 &&
    route.every((choices, i) => Array.isArray(choices) && choices.length > 0 && choices.length <= 32 &&
      choices.every(value => typeof value === 'string' && (i % 2
        ? value === '*' || value === '**' || knownOperation(value)
        : componentType(value))))
}

function* trace(index, route) {
  const queue = []
  const seen = new Set()
  function visit(id, position, parent, via) {
    const key = position + ':' + id
    if (seen.has(key)) return
    seen.add(key)
    queue.push({id, position, parent, via})
  }
  // Prefixes may start only at real traffic sources, never at an orphaned service.
  for (const node of index.nodesById.values()) {
    if (node.type === 'client' || node.type === 'scheduler') visit(node.id, -1)
  }
  for (const step of queue) {
    const {id, position} = step
    if (position === route.length - 1) {
      const nodes = [], edges = []
      for (let cursor = step; cursor; cursor = cursor.parent) {
        nodes.push(cursor.id)
        if (cursor.via) edges.push(cursor.via)
      }
      yield {destination: id, nodes, edges}
      continue
    }
    if (position === -1) {
      if (route[0].includes(index.nodesById.get(id).type)) visit(id, 0, step.parent, step.via)
      for (const edge of index.outgoing.get(id) ?? []) {
        if (edge.operation !== 'fail') visit(edge.to, -1, step, edge.id)
      }
      continue
    }
    const operations = route[position + 1]
    for (const edge of index.outgoing.get(id) ?? []) {
      // Only an explicit failure route can use a dead-letter handoff.
      if (edge.operation === 'fail' && !operations.includes('fail')) continue
      if (operations.includes('**')) visit(edge.to, position, step, edge.id)
      else if (!operations.includes('*') && !operations.includes(edge.operation)) continue
      if (route[position + 2].includes(index.nodesById.get(edge.to).type)) {
        visit(edge.to, position + 2, step, edge.id)
      }
    }
  }
}

export const operationPath = {
  patterns: new Set(),
  validate(params, path, errors) {
    unknownKeys(params, new Set(["routes", "pattern", "minDestinations"]), path, errors)
    if (Object.hasOwn(params, 'minDestinations') &&
        (!Number.isInteger(params.minDestinations) || params.minDestinations < 1 || params.minDestinations > 100)) {
      errors.push(issue('malformed', path + '.minDestinations', 'Use a count from 1 through 100.'))
    }
    const {routes} = params
    if (!Array.isArray(routes) || routes.length < 1 || routes.length > 16 || !routes.every(validRoute)) {
      errors.push(issue('malformed', path + '.routes', 'Use one to sixteen routes of alternating component and operation choices.'))
    }
  },
  run({routes, minDestinations = 1}, index) {
    const destinations = new Set()
    const nodes = [], edges = []
    for (const route of routes) {
      for (const match of trace(index, route)) {
        if (destinations.has(match.destination)) continue
        destinations.add(match.destination)
        nodes.push(...match.nodes)
        edges.push(...match.edges)
        if (destinations.size >= minDestinations) {
          const explanation = minDestinations === 1 ? 'A connected path shows the required operations.'
            : 'The paths reach ' + minDestinations + ' distinct destinations.'
          return {status: 'Met', explanation, evidence: evidenceOf(nodes, edges)}
        }
      }
    }
    return {
      status: 'Gap',
      explanation: destinations.size ? 'These paths need ' + minDestinations + ' distinct destinations.'
        : 'No matching path was found from a client or scheduler. Check the direction and operation of each connection.',
      evidence: evidenceOf(nodes, edges),
    }
  },
}
