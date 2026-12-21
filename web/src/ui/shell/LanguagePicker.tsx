import {useRef, type KeyboardEvent} from 'react'
import type {Language} from '../../session'

const preference = 'algo-ninja:language'

export function preferredLanguage(): Language {
  try { return localStorage.getItem(preference) === 'py' ? 'py' : 'js' }
  catch { return 'js' }
}

const languages = ['js', 'py'] as const
const languageName: Record<Language, string> = {js: 'JavaScript', py: 'Python'}

function step(index: number, key: string, count: number) {
  if (key === 'ArrowRight' || key === 'ArrowDown') return (index + 1) % count
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (index - 1 + count) % count
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return undefined
}

export function LanguagePicker({lang, onLanguage}: {lang: Language, onLanguage: (language: Language) => void}) {
  const languageRefs = useRef<Partial<Record<Language, HTMLButtonElement | null>>>({})
  function selectLanguage(next: Language) {
    if (next === lang) {
      languageRefs.current[next]?.focus()
      return
    }
    try { localStorage.setItem(preference, next) }
    catch { /* Keep the in-memory choice when browser storage is unavailable. */ }
    onLanguage(next)
    languageRefs.current[next]?.focus()
  }

  function onLanguageKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const next = step(index, event.key, languages.length)
    if (next === undefined) return
    event.preventDefault()
    selectLanguage(languages[next])
  }

  return <nav className="language-picker" aria-label="Language">
      {languages.map((item, index) => <button
        key={item}
        type="button"
        aria-label={languageName[item]}
        ref={node => { languageRefs.current[item] = node }}
        aria-pressed={item === lang}
        tabIndex={item === lang ? 0 : -1}
        onKeyDown={event => onLanguageKey(event, index)}
        onClick={() => selectLanguage(item)}>
        <b className={item}>{item.toUpperCase()}</b><span>{languageName[item]}</span>
      </button>)}
  </nav>
}
