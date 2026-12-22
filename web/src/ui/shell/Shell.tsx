import {useEffect, useRef, useState, type ReactNode} from 'react'
import {Reader} from '../../reader/Reader'
import {publicAsset} from '../public-assets'

export type Section = 'practice' | 'system-design'

const sectionLinks: {id: Section, label: string, hash?: string}[] = [
  {id: 'practice', label: 'Practice'},
  {id: 'system-design', label: 'System design', hash: '#/system-design'},
]

export function sectionFromHash(): Section {
  const hash = location.hash
  if (hash === '#/system-design' || hash.startsWith('#/system-design/')) return 'system-design'
  return 'practice'
}

export function Art({src, className}: {src: string, className: string}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className={className + ' art-fallback'} aria-hidden="true" />
  return <img className={className} src={src} alt="" onError={() => setFailed(true)} />
}

export function Shell({section, practiceHref, children, languagePicker}: {
  section: Section
  practiceHref: string
  children: ReactNode
  languagePicker?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (open) firstLink.current?.focus()
  }, [open])
  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      menu.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])
  return <div className="workspace">
    <header>
      <a className="brand" href={practiceHref} onClick={() => setOpen(false)}>
        <Art className="mark" src={publicAsset('art/torii.svg')} />
        Algo Ninja
      </a>
      {section === 'practice' && languagePicker}
      <div className="header-tools">
        <button ref={menu} type="button" className="menu-toggle" tabIndex={0} aria-expanded={open} aria-controls="sections"
          onClick={() => setOpen(value => !value)}>Menu</button>
      </div>
      <nav id="sections" className="sections" aria-label="Sections" data-open={open ? 'true' : 'false'}>
        {sectionLinks.map(link => {
          // WebKit leaves links out of tab order unless tabindex is set.
          return <a key={link.id} href={link.id === 'practice' ? practiceHref : link.hash}
            ref={link.id === 'practice' ? firstLink : undefined} tabIndex={0}
            aria-current={section === link.id ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</a>
        })}
      </nav>
    </header>
    {section === 'practice' ? children : <Reader />}
  </div>
}
