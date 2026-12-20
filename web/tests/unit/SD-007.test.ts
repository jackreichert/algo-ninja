import {expect, test} from 'vitest'
import {parseFlowchart} from '@mermaid-js/diagram-flowchart/language'
import {parseDraft, projectSemantics, type StudioDraft} from '../../studio-core/model/draft.mjs'
import planDraft from '../../studio-core/fixtures/notifications-draft.json'
import branchingFile from '../fixtures/mermaid/branching.json'
import hostileFile from '../fixtures/mermaid/hostile.json'
import {exportMermaid} from '../../src/studio/export/mermaid'

function mustDraft(input: unknown): StudioDraft {
  const parsed = parseDraft(input)
  expect(parsed.ok, parsed.ok ? '' : parsed.errors.map(error => error.message).join(' ')).toBe(true)
  if (!parsed.ok) throw new Error('unreachable')
  return parsed.document
}

function decodeLabel(text: string): string {
  const named: Record<string, string> = {quot: '"', lt: '<', gt: '>', amp: '&'}
  const numeric = text.replace(/&#(\d+);/g, (_match, value: string) => String.fromCodePoint(Number(value)))
  return numeric.replace(/&([a-z]+);/g, (match, name: string) => named[name] ?? match)
}

function readDiagram(source: string) {
  const result = parseFlowchart(source)
  const errors = result.diagnostics.filter(item => item.severity === 'error')
  expect(errors.map(item => item.message)).toEqual([])
  return result
}

const planText = [
  'flowchart LR',
  '  n1["Intake"]',
  '  n2["Urgent jobs"]',
  '  n1 -->|enqueue| n2',
  '',
].join('\n')

test('the plan graph is a flowchart LR with generated ids and operation labels', () => {
  const document = mustDraft(planDraft)
  const before = structuredClone(document)
  const source = exportMermaid(document)
  expect(document).toEqual(before)
  expect(source).toBe(planText)
  expect(source).not.toContain('ingress')
  expect(source).not.toContain('urgent')
  expect(source).not.toContain('positions')

  const diagram = readDiagram(source)
  expect(diagram.model.direction).toBe('LR')
  expect(diagram.model.vertices.map(vertex => [vertex.id, vertex.text])).toEqual([
    ['n1', 'Intake'],
    ['n2', 'Urgent jobs'],
  ])
  expect(diagram.model.edges.map(edge => [edge.start, edge.end, edge.text])).toEqual([
    ['n1', 'n2', 'enqueue'],
  ])
  expect(diagram.model.links).toEqual([])
  expect(diagram.model.callbacks).toEqual([])
})

test('a branching graph keeps disconnected nodes, cycles, and sorted generated ids', () => {
  const document = mustDraft(branchingFile)
  const semantics = projectSemantics(document)
  const source = exportMermaid(document)
  const diagram = readDiagram(source)
  const labels = new Map(document.nodes.map(node => [node.id, node.label]))
  expect(diagram.model.direction).toBe('LR')
  expect(diagram.model.vertices.map(vertex => vertex.id)).toEqual(semantics.nodes.map((_node, index) => `n${index + 1}`))
  expect(diagram.model.vertices.map(vertex => vertex.id)).not.toEqual(semantics.nodes.map(node => node.id))
  expect(diagram.model.vertices.map(vertex => decodeLabel(vertex.text))).toEqual(semantics.nodes.map(node => labels.get(node.id)))
  expect(diagram.model.edges.map(edge => [edge.start, edge.end, edge.text])).toEqual([
    ['n5', 'n4', 'call'],
    ['n3', 'n4', 'forward'],
    ['n4', 'n5', 'call'],
    ['n1', 'n3', 'call'],
  ])
  expect(diagram.model.vertices).toHaveLength(5)
  expect(diagram.model.edges).toHaveLength(4)
  expect(source).not.toContain('NOTE-SENTINEL')
  expect(source).not.toContain('DECISION-SENTINEL')
  expect(source).not.toContain('ASSUMPTION-SENTINEL')
  expect(source).not.toContain('GROUP-SENTINEL')
  expect(source).not.toContain('4242')
  expect(source).not.toContain('ingress')
  expect(source).not.toContain('urgent')
  expect(source).not.toContain('bulk')
  expect(source).not.toContain('javascript:')
  expect(source).not.toContain('%%')
})

test('dragging and reordering the input do not change the diagram text', () => {
  const document = mustDraft(branchingFile)
  const original = exportMermaid(document)
  document.nodes.reverse()
  document.edges.reverse()
  document.view.positions.alpha = [900, -20]
  document.view.positions.zeta = [1, 1]
  document.view.viewport = {x: 12, y: -4, zoom: 0.5}
  document.revision = 99
  expect(exportMermaid(document)).toBe(original)
})

test('quotes, line breaks, brackets, unicode, and directive text stay one label', () => {
  const document = mustDraft(hostileFile)
  const source = exportMermaid(document)
  const diagram = readDiagram(source)
  const label = document.nodes[0]?.label ?? ''
  expect(diagram.model.vertices).toHaveLength(1)
  expect(diagram.model.edges).toHaveLength(0)
  expect(diagram.model.links).toEqual([])
  expect(diagram.model.callbacks).toEqual([])
  expect(diagram.model.classes).toEqual([])
  expect(diagram.model.subgraphs).toEqual([])
  expect(diagram.model.vertices[0]?.id).toBe('n1')
  expect(diagram.model.vertices[0]?.id).not.toBe(document.nodes[0]?.id)
  expect(diagram.model.vertices[0]?.labelType).toBe('string')
  expect(decodeLabel(diagram.model.vertices[0]?.text ?? '')).toBe(label)
  expect(source).not.toContain('%%')
  expect(source).not.toContain('<')
  expect(source).not.toMatch(/^\s*click\b/m)
  expect(source).not.toMatch(/^\s*classDef\b/m)
  expect(source).not.toMatch(/^\s*style\b/m)
  expect(source).not.toContain('PROVIDER-EXAMPLE-SENTINEL')
  expect(label).toContain('%%{init:')
  expect(label).toContain('click n1')
  expect(label).toContain('<img')
})

test('duplicate labels stay distinct and an empty label stays one blank node', () => {
  const duplicated = mustDraft({
    schemaVersion: 1,
    exerciseId: 'notifications',
    exerciseVersion: 1,
    revision: 1,
    nodes: [
      {id: 'end', type: 'client', label: 'Same', config: {}},
      {id: 'subgraph', type: 'cache', label: 'Same', config: {}},
    ],
    edges: [],
    view: {
      positions: {end: [1, 1], subgraph: [2, 2]},
      viewport: {x: 0, y: 0, zoom: 1},
      groups: [],
      notes: [],
    },
    assumptions: [],
    decision: '',
  })
  const duplicateDiagram = readDiagram(exportMermaid(duplicated))
  expect(duplicateDiagram.model.vertices.map(vertex => [vertex.id, vertex.text])).toEqual([
    ['n1', 'Same'],
    ['n2', 'Same'],
  ])
  expect(exportMermaid(duplicated)).not.toContain('subgraph')
  expect(exportMermaid(duplicated)).not.toContain('end')

  const empty = mustDraft({
    schemaVersion: 1,
    exerciseId: 'notifications',
    exerciseVersion: 1,
    revision: 1,
    nodes: [{id: 'n1', type: 'client', label: '', config: {}}],
    edges: [],
    view: {
      positions: {},
      viewport: {x: 0, y: 0, zoom: 1},
      groups: [],
      notes: [],
    },
    assumptions: [],
    decision: '',
  })
  const emptyDiagram = readDiagram(exportMermaid(empty))
  expect(emptyDiagram.model.vertices).toHaveLength(1)
  expect(decodeLabel(emptyDiagram.model.vertices[0]?.text ?? '')).toBe('\u200b')
  expect(emptyDiagram.model.edges).toHaveLength(0)
})

test('an invalid draft is not turned into diagram text', () => {
  const document = mustDraft(planDraft)
  document.edges[0]!.operation = 'click'
  expect(() => exportMermaid(document)).toThrow(/not a known operation/)
})
