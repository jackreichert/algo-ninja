import {progress, systemDesign} from '../../features'
import {lazy, Suspense, useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react'
import {designRest, followKata, isProgressPath, kataSlugFromPath, progressPath, systemDesignPath} from '../../route'
import {publicAsset} from '../public-assets'
import {showHeaderMenu} from './menu'

const Reader = __FLAGS__.systemDesign
  ? lazy(() => import('../../reader/Reader').then(module => ({default: module.Reader})))
  : null

export type Section = 'progress' | 'practice' | 'system-design'

const sectionLinks: {id: Section, label: string, href?: string}[] = [
  {id: 'practice', label: 'Practice'},
  ...(systemDesign ? [{id: 'system-design' as const, label: 'System design', href: systemDesignPath()}] : []),
  ...(progress ? [{id: 'progress' as const, label: 'Progress', href: progressPath()}] : []),
]

export function sectionFromLocation(pathname = location.pathname, hash = location.hash): Section {
  if (progress && (isProgressPath(pathname) || hash === '#/progress')) return 'progress'
  if (!systemDesign) return 'practice'
  if (designRest(pathname) !== undefined || hash === '#/system-design' || hash.startsWith('#/system-design/')) {
    return 'system-design'
  }
  return 'practice'
}

export function Art({src, className}: {src: string, className: string}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className={className + ' art-fallback'} aria-hidden="true" />
  return <img className={className} src={src} alt="" onError={() => setFailed(true)} />
}

// Below this workspace width the header would wrap, so browse and language join the menu.
const crowdedAt = 520

export function Shell({section, practiceHref, children, languagePicker, browse, catalog}: {
  section: Section
  practiceHref: string
  children: ReactNode
  languagePicker?: ReactNode
  browse?: ReactNode
  catalog?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [crowded, setCrowded] = useState(() => window.innerWidth * 0.8 <= crowdedAt)
  const menu = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const workspace = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = workspace.current
    if (!node) return
    const observer = new ResizeObserver(entries => {
      const box = entries[0].contentBoxSize?.[0]?.inlineSize ?? entries[0].contentRect.width
      setCrowded(box <= crowdedAt)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    panel.current?.querySelector<HTMLElement>('button, a[href]')?.focus()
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
    window.addEventListener('popstate', close)
    return () => {
      window.removeEventListener('hashchange', close)
      window.removeEventListener('popstate', close)
    }
  }, [])
  function openPractice(event: MouseEvent<HTMLAnchorElement>) {
    const slug = kataSlugFromPath(event.currentTarget.pathname)
    if (slug) followKata(event, slug)
    setOpen(false)
  }
  const fold = crowded && (!!browse || section === 'practice')
  const menuShown = showHeaderMenu(sectionLinks.length, fold)
  const folded = fold ? <div className="menu-fold">
    {browse && <div onClick={() => setOpen(false)}>{browse}</div>}
    {section === 'practice' && languagePicker}
  </div> : null
  return <div className="workspace" ref={workspace}>
    <header>
      <div className="identity">
        <a className="brand" href={practiceHref} onClick={openPractice}>
          <Art className="mark" src={publicAsset('art/torii.svg')} />
          Algo Ninja
        </a>
        {!crowded && browse}
      </div>
      <div className="header-end">
        {!crowded && section === 'practice' && languagePicker}
        {menuShown &&
          <div className="header-tools">
            <button ref={menu} type="button" className="menu-toggle" tabIndex={0} aria-expanded={open} aria-controls="sections"
              onClick={() => setOpen(value => !value)}>Menu</button>
          </div>}
      </div>
      {menuShown &&
        <nav ref={panel} id="sections" className="sections" aria-label={crowded ? 'Menu' : 'Sections'} data-open={open ? 'true' : 'false'}>
          {folded}
          {sectionLinks.map(link => {
            // WebKit leaves links out of tab order unless tabindex is set.
            return <a key={link.id} href={link.id === 'practice' ? practiceHref : link.href}
              tabIndex={0}
              aria-current={section === link.id ? 'page' : undefined}
              onClick={link.id === 'practice' ? openPractice : () => setOpen(false)}>{link.label}</a>
          })}
        </nav>}
    </header>
    {catalog}
    {Reader && systemDesign && section === 'system-design'
      ? <Suspense fallback={<main role="status">Loading design…</main>}><Reader /></Suspense> : children}
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} <a href="https://jackreichert.com" target="_blank" rel="noreferrer noopener">Jack Reichert</a></p>
    </footer>
  </div>
}
