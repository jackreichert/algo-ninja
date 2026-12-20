export type Result = { id: string, passed: boolean, error?: string }
export function validResults(rows: unknown, ids: string[]): rows is Result[] {
  return Array.isArray(rows) && ids.length > 0 && rows.length === ids.length &&
    rows.every((row,i) => row?.id === ids[i] && typeof row.passed === 'boolean' &&
      (row.error === undefined || (typeof row.error === 'string' && row.error.length <= 8192)))
}
