import {createContext, useCallback, useContext, useEffect, useMemo, useRef, type KeyboardEvent as ReactKey} from 'react'
import {
  Background,
  Handle,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  ViewportPortal,
  useReactFlow,
  type Node,
  type NodeChange,
  type NodeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import './flow.css'
import {Glyph} from './Glyph'
import {operationsBetween, type Point, type StudioDraft} from './commands'
import type {Selection} from './useStudio'

type ComponentData = {kind: string, label: string, groups: string, evidence: string}
type NoteData = {text: string}
type ComponentFlowNode = Node<ComponentData, 'component'>
type NoteFlowNode = Node<NoteData, 'note'>
type FlowNode = ComponentFlowNode | NoteFlowNode

const arrowStep: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

const NodeKeys = createContext<(event: ReactKey, id: string) => void>(() => {})

function ComponentNode({id, data}: NodeProps<ComponentFlowNode>) {
  const move = useContext(NodeKeys)
  return <div className={data.evidence ? 'studio-node is-evidence' : 'studio-node'} tabIndex={0} onKeyDown={event => move(event, id)}>
    <Handle type="target" position={Position.Left} aria-label={`Connect to ${data.label}`} />
    <span className="node-title"><Glyph name={data.kind}/>{data.label}</span>
    {data.groups ? <small>{data.groups}</small> : null}
    {data.evidence ? <strong className="studio-evidence-label">{data.evidence}</strong> : null}
    <Handle type="source" position={Position.Right} aria-label={`Connect from ${data.label}`} />
  </div>
}

function NoteNode({id, data}: NodeProps<NoteFlowNode>) {
  const move = useContext(NodeKeys)
  return <p className="studio-note" tabIndex={0} onKeyDown={event => move(event, id)}>{data.text}</p>
}

const nodeTypes = {component: ComponentNode, note: NoteNode}

function nearly(left: {x: number, y: number, zoom: number}, right: {x: number, y: number, zoom: number}) {
  return Math.abs(left.x - right.x) < 0.5
    && Math.abs(left.y - right.y) < 0.5
    && Math.abs(left.zoom - right.zoom) < 0.001
}

function kindOf(draft: StudioDraft, id: string): 'node' | 'note' {
  return draft.view.notes.some(note => note.id === id) ? 'note' : 'node'
}

function storedAt(draft: StudioDraft, id: string): Point | null {
  const note = draft.view.notes.find(item => item.id === id)
  if (note) return note.x === undefined || note.y === undefined ? null : [note.x, note.y]
  return draft.view.positions[id] ?? null
}

function paneTarget(target: EventTarget | null) {
  return target instanceof Element
    && Boolean(target.closest('.react-flow__pane'))
    && !target.closest('.react-flow__node, .react-flow__handle, a, button')
}

export function FlowView({
  draft,
  selection,
  placing,
  onPlace,
  onDropType,
  onSelect,
  onPreview,
  onConnect,
  onViewport,
  evidence,
}: {
  draft: StudioDraft
  selection: Selection | null
  placing: boolean
  onPlace: (position: Point) => void
  onDropType: (type: string, position: Point) => void
  onSelect: (selection: Selection | null) => void
  onPreview: (moves: {id: string, position: Point}[], dragging: boolean) => void
  onConnect: (from: string, to: string) => void
  onViewport: (viewport: {x: number, y: number, zoom: number}) => void
  evidence: {nodes: readonly string[], edges: readonly string[], label: string} | null
}) {
  const flow = useReactFlow()
  const draftRef = useRef(draft)
  draftRef.current = draft
  const handlers = useRef({onPlace, onDropType, onSelect, onPreview, onConnect, onViewport})
  handlers.current = {onPlace, onDropType, onSelect, onPreview, onConnect, onViewport}
  const placingRef = useRef(placing)
  placingRef.current = placing
  const selectionRef = useRef(selection)
  selectionRef.current = selection
  const placed = useRef(false)
  const pointerDown = useRef<{x: number, y: number} | null>(null)
  const sizes = useRef(new Map<string, {width: number, height: number}>())
  const viewport = draft.view.viewport

  useEffect(() => {
    placed.current = false
  }, [placing])

  useEffect(() => {
    const current = flow.getViewport()
    if (nearly(current, viewport)) return
    void flow.setViewport(viewport, {duration: 0})
  }, [flow, viewport])

  const evidenceNodes = evidence?.nodes ?? []
  const evidenceEdges = evidence?.edges ?? []
  const evidenceLabel = evidence?.label ?? ''
  const nodeKey = JSON.stringify({
    nodes: draft.nodes.map(node => [node.id, node.type, node.label]),
    positions: draft.view.positions,
    groups: draft.view.groups.map(group => [group.id, group.label, group.nodeIds]),
    notes: draft.view.notes.map(note => [note.id, note.text, note.x ?? null, note.y ?? null]),
    selected: selection && (selection.kind === 'node' || selection.kind === 'note') ? selection.id : '',
    evidenceNodes,
    evidenceLabel,
  })
  const edgeKey = JSON.stringify({
    edges: draft.edges.map(edge => [edge.id, edge.from, edge.to, edge.operation, edge.traffic ?? null]),
    labels: draft.nodes.map(node => [node.id, node.label]),
    selected: selection?.kind === 'edge' ? selection.id : '',
    evidenceEdges,
    evidenceLabel,
  })
  const nodes = useMemo(() => {
    const current = draftRef.current
    const picked = selection && (selection.kind === 'node' || selection.kind === 'note') ? selection.id : ''
    const marked = new Set(evidenceNodes)
    const flowNodes: FlowNode[] = current.nodes.map(node => {
      const evidenceText = marked.has(node.id) ? evidenceLabel : ''
      return {
        id: node.id,
        type: 'component' as const,
        position: {
          x: current.view.positions[node.id]?.[0] ?? 0,
          y: current.view.positions[node.id]?.[1] ?? 0,
        },
        data: {
          kind: node.type,
          label: node.label,
          groups: current.view.groups.filter(group => group.nodeIds.includes(node.id)).map(group => group.label).join(', '),
          evidence: evidenceText,
        },
        measured: sizes.current.get(node.id),
        selected: picked === node.id,
        ariaLabel: evidenceText ? `${node.label} component, ${evidenceText}` : `${node.label} component`,
      }
    })
    for (const note of current.view.notes) {
      if (note.x === undefined || note.y === undefined) continue
      flowNodes.push({
        id: note.id,
        type: 'note' as const,
        position: {x: note.x, y: note.y},
        data: {text: note.text},
        measured: sizes.current.get(note.id),
        selected: picked === note.id,
        ariaLabel: `Note ${note.text}`,
      })
    }
    return flowNodes
  }, [nodeKey, selection])
  const edges = useMemo(() => {
    const current = draftRef.current
    const marked = new Set(evidenceEdges)
    return current.edges.map(edge => {
      const from = current.nodes.find(node => node.id === edge.from)
      const to = current.nodes.find(node => node.id === edge.to)
      const operation = edge.traffic ? `${edge.operation} · ${edge.traffic}` : edge.operation
      const evidenceText = marked.has(edge.id) ? evidenceLabel : ''
      const name = `${edge.operation} from ${from?.label ?? edge.from} to ${to?.label ?? edge.to}`
      return {
        id: edge.id,
        source: edge.from,
        target: edge.to,
        label: evidenceText ? `${evidenceText} · ${operation}` : operation,
        selected: selection?.kind === 'edge' && selection.id === edge.id,
        ariaLabel: evidenceText ? `${evidenceText}, ${name}` : name,
      }
    })
  }, [edgeKey, selection])

  const onNodesChange = useCallback((changes: NodeChange<FlowNode>[]) => {
    const current = draftRef.current
    const moves: {id: string, position: Point}[] = []
    for (const change of changes) {
      if (change.type === 'dimensions' && change.dimensions) {
        sizes.current.set(change.id, {width: change.dimensions.width, height: change.dimensions.height})
        continue
      }
      // A mid-drag update replaces the node and cancels the gesture.
      if (change.type !== 'position' || !change.position || change.dragging) continue
      const stored = storedAt(current, change.id)
      const x = change.position.x
      const y = change.position.y
      if (stored && Math.abs(stored[0] - x) < 0.5 && Math.abs(stored[1] - y) < 0.5) continue
      moves.push({id: change.id, position: [x, y]})
    }
    if (moves.length > 0) handlers.current.onPreview(moves, false)
  }, [])

  const moveByKey = useCallback((event: ReactKey, id: string) => {
    const step = arrowStep[event.key]
    if (!step) return
    const picked = selectionRef.current
    if (!picked || (picked.kind !== 'node' && picked.kind !== 'note') || picked.id !== id) return
    const at = storedAt(draftRef.current, id)
    if (!at) return
    event.preventDefault()
    event.stopPropagation()
    const factor = event.shiftKey ? 20 : 5
    handlers.current.onPreview([{id, position: [at[0] + step[0] * factor, at[1] + step[1] * factor]}], false)
  }, [])

  const placeAt = useCallback((clientX: number, clientY: number) => {
    if (!placingRef.current || placed.current) return
    placed.current = true
    const point = flow.screenToFlowPosition({x: clientX, y: clientY})
    handlers.current.onPlace([point.x, point.y])
  }, [flow])

  return <NodeKeys.Provider value={moveByKey}><div
    className="studio-flow"
    onPointerDownCapture={event => {
      pointerDown.current = {x: event.clientX, y: event.clientY}
    }}
    onPointerUpCapture={event => {
      const start = pointerDown.current
      pointerDown.current = null
      if (!start || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6) return
      if (!paneTarget(event.target)) return
      placeAt(event.clientX, event.clientY)
    }}
  >
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onNodeClick={(_event, node) => {
        handlers.current.onSelect({kind: kindOf(draftRef.current, node.id), id: node.id})
      }}
      onEdgeClick={(_event, edge) => {
        handlers.current.onSelect({kind: 'edge', id: edge.id})
      }}
      onConnect={connection => {
        if (!connection.source || !connection.target) return
        onConnect(connection.source, connection.target)
      }}
      onPaneClick={event => {
        if (!paneTarget(event.target)) return
        placeAt(event.clientX, event.clientY)
      }}
      onDragOver={event => {
        const types = Array.from(event.dataTransfer.types)
        if (!types.includes('application/algo-dojo') && !types.includes('text/plain')) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'copy'
      }}
      onDrop={event => {
        event.preventDefault()
        const key = event.dataTransfer.getData('application/algo-dojo') || event.dataTransfer.getData('text/plain')
        if (!key) return
        const point = flow.screenToFlowPosition({x: event.clientX, y: event.clientY})
        onDropType(key, [point.x, point.y])
      }}
      onMoveEnd={(_event, next) => {
        if (nearly(next, draftRef.current.view.viewport)) return
        handlers.current.onViewport(next)
      }}
      isValidConnection={connection => {
        const current = draftRef.current
        const source = current.nodes.find(node => node.id === connection.source)
        const target = current.nodes.find(node => node.id === connection.target)
        if (!source || !target || source.id === target.id) return false
        return operationsBetween(source.type, target.type).length > 0
      }}
      deleteKeyCode={null}
      nodesFocusable
      edgesFocusable
      panOnDrag
      zoomOnScroll
      zoomOnPinch
      panOnScroll
      autoPanOnNodeFocus={false}
      minZoom={0.2}
      maxZoom={2}
      colorMode="dark"
      defaultViewport={viewport}
      fitView={false}
      selectionOnDrag={false}
      edgesReconnectable={false}
      connectionRadius={28}
      aria-label="Design canvas"
      proOptions={{hideAttribution: false}}
    >
      <Background color="#53656b" gap={22} size={1.3} />
      <ViewportPortal>
        {draft.view.groups.map(group => {
          const points = group.nodeIds.flatMap(id => {
            const point = draft.view.positions[id]
            return point ? [point] : []
          })
          if (points.length === 0) return null
          const minX = Math.min(...points.map(point => point[0])) - 18
          const minY = Math.min(...points.map(point => point[1])) - 28
          const maxX = Math.max(...points.map(point => point[0])) + 168
          const maxY = Math.max(...points.map(point => point[1])) + 72
          return <div
            key={group.id}
            className="studio-group-box"
            style={{
              position: 'absolute',
              transform: `translate(${minX}px, ${minY}px)`,
              width: maxX - minX,
              height: maxY - minY,
            }}
            aria-hidden="true"
          >{group.label}</div>
        })}
      </ViewportPortal>
      {draft.nodes.length === 0 && draft.view.notes.length === 0
        ? <Panel position="top-center" className="start-sketch">
          <div className="starter-diagram" aria-hidden="true">
            <Glyph name="client"/><span>⤏</span><Glyph name="service"/><span>⤏</span><Glyph name="database"/>
          </div>
          <strong>Start your diagram</strong>
          <p>Drag a component here or select one in Components. Connect two ports to define an operation.</p>
        </Panel>
        : null}
    </ReactFlow>
  </div></NodeKeys.Provider>
}

function CanvasToolbar({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onViewport,
}: {
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
  onViewport: (viewport: {x: number, y: number, zoom: number}) => void
}) {
  const flow = useReactFlow()

  async function zoom(direction: 1 | -1) {
    if (direction > 0) await flow.zoomIn({duration: 0})
    else await flow.zoomOut({duration: 0})
    onViewport(flow.getViewport())
  }

  async function fit() {
    await flow.fitView({duration: 0, padding: 0.2})
    onViewport(flow.getViewport())
  }

  function pan(dx: number, dy: number) {
    const current = flow.getViewport()
    const next = {x: current.x + dx, y: current.y + dy, zoom: current.zoom}
    void flow.setViewport(next, {duration: 0})
    onViewport(next)
  }

  return <div className="studio-toolbar">
    <button type="button" aria-label="Undo" title="Undo" onClick={onUndo} disabled={!canUndo}><Glyph name="Undo" /></button>
    <button type="button" aria-label="Redo" title="Redo" onClick={onRedo} disabled={!canRedo}><Glyph name="Redo" /></button>
    <button type="button" aria-label="Fit" title="Fit" onClick={() => void fit()}><Glyph name="Fit" /></button>
    <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => void zoom(1)}><Glyph name="Zoom in" /></button>
    <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => void zoom(-1)}><Glyph name="Zoom out" /></button>
    <button type="button" aria-label="Pan left" title="Pan left" onClick={() => pan(-80, 0)}><Glyph name="Pan left" /></button>
    <button type="button" aria-label="Pan right" title="Pan right" onClick={() => pan(80, 0)}><Glyph name="Pan right" /></button>
    <button type="button" aria-label="Pan up" title="Pan up" onClick={() => pan(0, -80)}><Glyph name="Pan up" /></button>
    <button type="button" aria-label="Pan down" title="Pan down" onClick={() => pan(0, 80)}><Glyph name="Pan down" /></button>
  </div>
}

export function StudioSurface({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  ...flow
}: {
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
} & Parameters<typeof FlowView>[0]) {
  return <ReactFlowProvider>
    <div className="studio-stage">
      <CanvasToolbar
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={onUndo}
        onRedo={onRedo}
        onViewport={flow.onViewport}
      />
      <FlowView {...flow} />
    </div>
  </ReactFlowProvider>
}
