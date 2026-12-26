import {systemDesign} from '../../features'
import type {ReactNode} from 'react'
import {systemDesignPath} from '../../route'

// Course markdown is untrusted text. Tags stay text. Only http(s), lesson
// hashes, system-design paths, answer anchors, and published sort animations
// become live URLs.

type Block =
  | {kind: 'heading', level: number, text: string}
  | {kind: 'fence', text: string}
  | {kind: 'list', ordered: boolean, items: string[]}
  | {kind: 'paragraph', text: string}

function linkHref(url: string): string | null {
  if (/^https?:\/\//i.test(url)) {
    try {
      const parsed = new URL(url)
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null
      if (parsed.username || parsed.password) return null
      return parsed.href
    } catch {
      return null
    }
  }
  if (/^#\/lessons\/[a-z0-9-]+$/.test(url)) return url
  const design = designHref(url)
  if (design) return design
  if (url.startsWith('#/system-design') || url.startsWith('/system-design')) return null
  if (/^#answer(?:\/[a-z0-9-]+)?$/.test(url)) return url
  return null
}

function designHref(url: string): string | null {
  const bare = url.startsWith('#') ? url.slice(1) : url
  if (!bare.startsWith('/system-design') || !systemDesign) return null
  if (bare === '/system-design') return systemDesignPath()
  const page = /^\/system-design\/page\/(principles\/[a-z0-9-]+|[a-z0-9-]+)$/.exec(bare)
  if (page) return systemDesignPath(`page/${page[1]}`)
  const question = /^\/system-design\/([a-z0-9-]+)$/.exec(bare)
  if (question) return systemDesignPath(question[1])
  return null
}

function headingSlug(text: string, used: Map<string, number>): string {
  const plain = text.replace(/\[([^\]]*)\]\([^)\s]+\)/g, '$1').replace(/[*_`]/g, '')
  const base = plain.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'
  const seen = used.get(base) ?? 0
  used.set(base, seen + 1)
  return seen === 0 ? base : `${base}-${seen}`
}

function imageSrc(url: string): string | null {
  if (!/^media\/[a-z0-9-]+\/sort\.gif$/.test(url)) return null
  const base = import.meta.env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : `${base}/`}${url}`
}

function imageNode(alt: string, url: string, key: string) {
  const src = imageSrc(url)
  if (!src) return alt ? <span key={key}>{alt}</span> : null
  return <img key={key} src={src} alt={alt} />
}

function linkNode(label: ReactNode, url: string, key: string) {
  const href = linkHref(url)
  if (!href) return <span key={key}>{label}</span>
  const external = href.startsWith('http://') || href.startsWith('https://')
  return <a key={key} href={href} {...(external ? {rel: 'noreferrer'} : {})}>{label}</a>
}

function inline(source: string, prefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(`[^`]*`)|(\*\*[^*]+\*\*)|(\*[^*\n]+\*)|(!\[([^\]]*)\]\(([^)\s]+)\))|(\[([^\]]*)\]\(([^)\s]+)\))/g
  let cursor = 0
  let count = 0
  for (const match of source.matchAll(pattern)) {
    const start = match.index ?? 0
    if (start < cursor) continue
    if (start > cursor) nodes.push(source.slice(cursor, start))
    const key = `${prefix}-${count}`
    count += 1
    if (match[1] !== undefined) nodes.push(<code key={key}>{match[1].slice(1, -1)}</code>)
    else if (match[2] !== undefined) nodes.push(<strong key={key}>{inline(match[2].slice(2, -2), key)}</strong>)
    else if (match[3] !== undefined) nodes.push(<em key={key}>{inline(match[3].slice(1, -1), key)}</em>)
    else if (match[4] !== undefined) nodes.push(imageNode(match[5], match[6], key))
    else nodes.push(linkNode(inline(match[8], key), match[9], key))
    cursor = start + match[0].length
  }
  if (cursor < source.length) nodes.push(source.slice(cursor))
  return nodes
}

function blocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const result: Block[] = []
  let index = 0
  while (index < lines.length) {
    const line = lines[index]
    if (line.startsWith('```')) {
      const body: string[] = []
      index += 1
      while (index < lines.length && !lines[index].startsWith('```')) {
        body.push(lines[index])
        index += 1
      }
      if (index < lines.length) index += 1
      result.push({kind: 'fence', text: body.join('\n')})
      continue
    }
    if (line.trim() === '') {
      index += 1
      continue
    }
    const heading = /^(#{1,3})[ \t]+(.+)$/.exec(line)
    if (heading) {
      result.push({kind: 'heading', level: heading[1].length, text: heading[2].trim()})
      index += 1
      continue
    }
    if (/^[-*][ \t]+/.test(line) || /^\d+\.[ \t]+/.test(line)) {
      const ordered = /^\d+\./.test(line)
      const items: string[] = []
      while (index < lines.length) {
        const item = ordered
          ? /^\d+\.[ \t]+(.*)$/.exec(lines[index])
          : /^[-*][ \t]+(.*)$/.exec(lines[index])
        if (!item) break
        items.push(item[1])
        index += 1
      }
      result.push({kind: 'list', ordered, items})
      continue
    }
    const paragraph = [line]
    index += 1
    while (
      index < lines.length
      && lines[index].trim() !== ''
      && !lines[index].startsWith('```')
      && !/^#{1,3}[ \t]+/.test(lines[index])
      && !/^[-*][ \t]+/.test(lines[index])
      && !/^\d+\.[ \t]+/.test(lines[index])
    ) {
      paragraph.push(lines[index])
      index += 1
    }
    result.push({kind: 'paragraph', text: paragraph.join(' ')})
  }
  return result
}

function renderBlock(block: Block, index: number, used: Map<string, number>) {
  const key = `b${index}`
  if (block.kind === 'fence') return <pre key={key}><code>{block.text}</code></pre>
  if (block.kind === 'heading') {
    const content = inline(block.text, key)
    const id = headingSlug(block.text, used)
    if (block.level === 1) return <h2 key={key} id={id}>{content}</h2>
    if (block.level === 2) return <h3 key={key} id={id}>{content}</h3>
    return <h4 key={key} id={id}>{content}</h4>
  }
  if (block.kind === 'list') {
    const items = block.items.map((item, itemIndex) => <li key={itemIndex}>{inline(item, `${key}-${itemIndex}`)}</li>)
    return block.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>
  }
  return <p key={key}>{inline(block.text, key)}</p>
}

export function Markdown({source}: {source: string}) {
  const used = new Map<string, number>()
  return <div className="lesson-body">{blocks(source).map((block, index) => renderBlock(block, index, used))}</div>
}
