export type CaseCheck = {index: number, passed: boolean, actual?: string}
export type Result = { id: string, passed: boolean, error?: string, checks?: CaseCheck[] }

function validChecks(checks: unknown) {
  return checks === undefined || (Array.isArray(checks) && checks.length <= 256 &&
    checks.every(check => Number.isSafeInteger(check?.index) && check.index >= 0 &&
      typeof check.passed === 'boolean' && (check.actual === undefined ||
        (typeof check.actual === 'string' && check.actual.length <= 512))))
}

export function validResults(rows: unknown, ids: string[]): rows is Result[] {
  return Array.isArray(rows) && ids.length > 0 && rows.length === ids.length &&
    rows.every((row,i) => row?.id === ids[i] && typeof row.passed === 'boolean' && validChecks(row.checks) &&
      (row.error === undefined || (typeof row.error === 'string' && row.error.length <= 8192)))
}
