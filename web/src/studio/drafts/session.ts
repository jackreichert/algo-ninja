import {blankDraft, parseDraft, serializeDraft, type DraftExercise, type StudioDraft} from '../../../studio-core/model/draft.mjs'
import {SUPPORTED_RUBRIC_VERSIONS} from '../../../studio-core/schemas/versions.mjs'
import {
  openStudioDatabase,
  type CommitResult,
  type DraftRecord,
  type KeptRecord,
  type SaveFailure,
  type StudioDatabase,
} from '../storage/database'

export type {SaveFailure, KeptRecord}

export type SavePhase = 'idle' | 'saving' | 'saved'

export type ImportOutcome =
  | {outcome: 'replaced', document: StudioDraft}
  | {outcome: 'cancelled'}
  | {outcome: 'rejected', reason: 'invalid' | 'future'}

type Connect = () => Promise<StudioDatabase | null>

function errorCode(error: {message: string}): string {
  return 'code' in error && typeof error.code === 'string' ? error.code : ''
}

export function currentRubricVersion(): number {
  return SUPPORTED_RUBRIC_VERSIONS[SUPPORTED_RUBRIC_VERSIONS.length - 1] ?? 1
}

export function saveLabel(phase: SavePhase, failure: SaveFailure | null): string {
  if (phase === 'saving') return 'Saving'
  if (failure) return 'Unsaved'
  if (phase === 'saved') return 'Saved locally'
  return ''
}

export function saveState(phase: SavePhase, failure: SaveFailure | null): SavePhase | 'unsaved' {
  if (phase === 'saving') return 'saving'
  if (failure) return 'unsaved'
  if (phase === 'saved') return 'saved'
  return 'idle'
}

export function proposeBackup(raw: string, exercise: DraftExercise):
  | {ok: true, document: StudioDraft}
  | {ok: false, reason: 'invalid' | 'future'} {
  const parsed = parseDraft(raw, {exercise})
  if (!parsed.ok) {
    const future = parsed.errors.some(error => errorCode(error) === 'unknown-version')
    return {ok: false, reason: future ? 'future' : 'invalid'}
  }
  return {ok: true, document: parsed.document}
}

function same(left: StudioDraft, right: StudioDraft): boolean {
  return serializeDraft(left) === serializeDraft(right)
}

export class DraftSession {
  memory: StudioDraft
  phase: SavePhase = 'idle'
  failure: SaveFailure | null = null
  rubricNote = ''
  importNote = ''
  kept: KeptRecord[] = []
  newer: DraftRecord | null = null
  storedRaw = ''
  unreadable = false
  recordExists = false
  private baseRevision = 0
  private committed: StudioDraft | null = null
  private attempted: StudioDraft | null = null
  private pendingReplace = false
  private tail: Promise<void> = Promise.resolve()
  private onChange: (() => void) | null = null
  private database: StudioDatabase | null

  private constructor(
    private readonly connect: Connect,
    private readonly exercise: DraftExercise,
    private readonly rubricVersion: number,
    database: StudioDatabase | null,
    memory: StudioDraft,
  ) {
    this.database = database
    this.memory = memory
  }

  static async open(connect: Connect, exercise: DraftExercise, rubricVersion = currentRubricVersion()): Promise<DraftSession> {
    const database = await connect()
    const session = new DraftSession(connect, exercise, rubricVersion, database, blankDraft(exercise.id))
    if (!database) {
      session.failure = 'blocked'
      return session
    }
    try {
      const read = await database.read(exercise.id)
      session.kept = await database.listKept(exercise.id)
      if (read.status === 'empty') return session
      if (read.status === 'unreadable') {
        session.failure = 'blocked'
        session.unreadable = true
        session.storedRaw = read.raw
        return session
      }
      session.recordExists = true
      session.baseRevision = read.record.document.revision
      session.committed = read.record.document
      session.memory = read.record.document
      session.phase = 'saved'
      if (read.record.rubricVersion !== rubricVersion) {
        session.rubricNote = `This draft was saved under rubric version ${read.record.rubricVersion}. It is still available.`
      }
      return session
    } catch {
      session.failure = 'blocked'
      return session
    }
  }

  close() {
    this.onChange = null
    this.database?.close()
    this.database = null
  }

  watch(onChange: () => void) {
    this.onChange = onChange
  }

  exportText(): string {
    return serializeDraft(this.memory)
  }

  importText(raw: string, confirm: () => boolean): ImportOutcome {
    const proposal = proposeBackup(raw, this.exercise)
    if (!proposal.ok) {
      this.importNote = 'That backup was not used.'
      return {outcome: 'rejected', reason: proposal.reason}
    }
    if (!confirm()) return {outcome: 'cancelled'}
    this.pendingReplace = true
    this.importNote = ''
    return {outcome: 'replaced', document: proposal.document}
  }

  cancelImport() {
    this.pendingReplace = false
    this.importNote = 'That backup was not used.'
  }

  settle(document: StudioDraft, options?: {force?: boolean}): Promise<void> {
    const replace = this.pendingReplace
    this.pendingReplace = false
    this.memory = document
    const run = this.tail.then(() => this.write(document, replace, options?.force === true))
    this.tail = run.then(() => undefined, () => undefined)
    return run
  }

  async retry() {
    await this.settle(this.memory, {force: true})
  }

  private async write(document: StudioDraft, replace: boolean, force: boolean) {
    const parsed = parseDraft(document, {exercise: this.exercise})
    if (!parsed.ok) {
      this.failure = 'failed'
      this.phase = 'idle'
      return
    }
    document = parsed.document
    this.memory = document
    if (!force && this.failure === null && this.committed && same(document, this.committed)) {
      this.phase = this.recordExists ? 'saved' : 'idle'
      return
    }
    if (!force && this.failure === 'conflict' && this.attempted && same(document, this.attempted)) {
      this.phase = 'idle'
      return
    }
    if (!force && !replace && !this.recordExists && same(document, blankDraft(this.exercise.id))) {
      this.phase = 'idle'
      return
    }
    if (!this.database) {
      this.database = await this.connect()
      if (!this.database) {
        this.failure = 'blocked'
        this.phase = 'idle'
        return
      }
    }
    this.phase = 'saving'
    this.importNote = ''
    this.attempted = document
    this.onChange?.()
    let result: CommitResult
    try {
      result = await this.database.commit({
        exerciseId: this.exercise.id,
        baseRevision: this.baseRevision,
        replace,
        record: {
          exerciseId: document.exerciseId,
          rubricVersion: this.rubricVersion,
          document,
        },
      })
      this.kept = await this.database.listKept(this.exercise.id)
    } catch {
      this.failure = 'failed'
      this.phase = 'idle'
      return
    }
    if (!result.ok) {
      this.failure = result.reason
      this.phase = 'idle'
      this.newer = result.active ?? this.newer
      return
    }
    this.recordExists = true
    this.unreadable = false
    this.storedRaw = ''
    this.baseRevision = document.revision
    this.committed = document
    this.memory = document
    this.failure = null
    this.newer = null
    this.phase = 'saved'
    const preserved = this.kept.find(item => item.kind === 'rubric')
    if (preserved) {
      this.rubricNote = `A draft from rubric version ${preserved.rubricVersion} is still available.`
    }
  }
}
