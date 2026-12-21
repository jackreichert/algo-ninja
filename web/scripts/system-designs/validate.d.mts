export type StudioDiagnostic = {
  file: string
  rule: string
  code: string
  path: string
  message: string
}

export function validateCourse(root: string): {
  ok: boolean
  errors: StudioDiagnostic[]
  interactive: number
  reader: number
}

export function formatDiagnostic(error: StudioDiagnostic): string
