export type StudioNode = {
  id: string
  type: string
  label: string
  config: Record<string, string | number>
}

export type StudioDraft = {
  schemaVersion: number
  exerciseId: string
  exerciseVersion: number
  revision: number
  nodes: StudioNode[]
  edges: {id: string, from: string, to: string, operation: string, traffic?: string}[]
  view: {
    positions: Record<string, [number, number]>
    viewport: {x: number, y: number, zoom: number}
    groups: {id: string, label: string, nodeIds: string[]}[]
    notes: {id: string, text: string, x?: number, y?: number}[]
  }
  assumptions: string[]
  decision: string
}

export type DraftExercise = {
  id: string
  allowedTypes: readonly string[]
}

export type SemanticGraph = {
  exerciseId: string
  exerciseVersion: number
  nodes: {id: string, type: string, config: Record<string, string | number>}[]
  edges: {id: string, from: string, to: string, operation: string, traffic?: string}[]
}

export function blankDraft(exerciseId?: string, exerciseVersion?: number): StudioDraft
export function serializeDraft(document: StudioDraft): string
export function parseDraft(input: unknown, options?: {exercise?: DraftExercise | null}):
  | {ok: true, document: StudioDraft}
  | {ok: false, errors: {message: string}[]}
export function projectSemantics(document: StudioDraft): SemanticGraph
