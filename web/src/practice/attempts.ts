import type {Language} from './progress'

export type Archive = {
  kata: string
  lang: Language
  at: string
  source: string
  passed: boolean
  hints: number
  minutes?: number
}

export function attemptLabel(archive: Archive, index: number): string {
  const when = archive.at.slice(0, 16).replace('T', ' ')
  const status = archive.passed ? 'passed' : 'failed'
  const hints = archive.hints === 1 ? '1 hint' : `${archive.hints} hints`
  const minutes = archive.minutes === undefined ? '' : `  ${archive.minutes} min`
  return `${index}  ${when}  ${status}  ${hints}${minutes}`
}

// First sheet at a stamp has no suffix. The next one is -2, matching dojo redo.
export function archiveFileName(archive: Archive, copiesBefore: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/.exec(archive.at)
  const stamp = match
    ? `${match[1]}${match[2]}${match[3]}T${match[4]}${match[5]}${match[6]}Z`
    : 'undated'
  const suffix = copiesBefore > 0 ? `-${copiesBefore + 1}` : ''
  return `${archive.kata}-${stamp}${suffix}.${archive.lang}`
}

export function copiesBefore(archives: readonly Archive[], index: number): number {
  const archive = archives[index]
  let count = 0
  for (let earlier = 0; earlier < index; earlier += 1) {
    const other = archives[earlier]
    if (other.kata === archive.kata && other.lang === archive.lang && other.at === archive.at) count += 1
  }
  return count
}
