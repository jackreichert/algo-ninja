import {validUtc} from '../practice/progress'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function sheetMark(lang: 'js' | 'py', status: 'open' | 'solved'): string {
  const name = lang === 'js' ? 'JS' : 'PY'
  return status === 'solved' ? `${name} ✓ Solved` : `${name} Open`
}

// solvedAt is the latest passing run, kept in UTC. A missing or invalid stamp has no hover time.
export function solvedWhen(solvedAt: string | undefined): string | undefined {
  if (!solvedAt || !validUtc(solvedAt)) return undefined
  const when = new Date(solvedAt)
  const minute = String(when.getUTCMinutes()).padStart(2, '0')
  const hour = String(when.getUTCHours()).padStart(2, '0')
  return `Solved ${when.getUTCDate()} ${MONTHS[when.getUTCMonth()]} ${when.getUTCFullYear()}, ${hour}:${minute} UTC`
}
