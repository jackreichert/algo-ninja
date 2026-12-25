export function sheetMark(lang: 'js' | 'py', status: 'open' | 'solved'): string {
  const name = lang === 'js' ? 'JS' : 'PY'
  return status === 'solved' ? `${name} ✓ Solved` : `${name} Open`
}
