import {describe, expect, it} from 'vitest'
import {appBase, designRoute, kataPath, kataSlugFromPath, progressPath, sectionAddress, systemDesignPath} from '../../src/route'

describe('kata paths', () => {
  it('builds a path under the site base', () => {
    expect(appBase('/algo-dojo/')).toBe('/algo-dojo')
    expect(appBase('/')).toBe('')
    expect(kataPath('phrase-palindrome', '/algo-dojo')).toBe('/algo-dojo/kata/phrase-palindrome')
    expect(kataPath('phrase-palindrome', '')).toBe('/kata/phrase-palindrome')
  })

  it('reads one slug and ignores other paths', () => {
    expect(kataSlugFromPath('/algo-dojo/kata/phrase-palindrome', '/algo-dojo')).toBe('phrase-palindrome')
    expect(kataSlugFromPath('/algo-dojo/kata/phrase-palindrome/', '/algo-dojo')).toBe('phrase-palindrome')
    expect(kataSlugFromPath('/algo-dojo/', '/algo-dojo')).toBeUndefined()
    expect(kataSlugFromPath('/algo-dojo/kata/a/b', '/algo-dojo')).toBeUndefined()
    expect(kataSlugFromPath('/kata/ring-queue', '')).toBe('ring-queue')
  })
})

describe('section addresses', () => {
  const enabled = {systemDesign: true, progress: true}
  const kata = '/algo-dojo/kata/phrase-palindrome'

  it('uses a path for system design and progress', () => {
    expect(systemDesignPath('page/readme', '/algo-dojo')).toBe('/algo-dojo/system-design/page/readme')
    expect(progressPath('')).toBe('/progress')
    expect(sectionAddress(kata, '#/system-design/page/readme', enabled, '/algo-dojo')).toBe('/algo-dojo/system-design/page/readme')
    expect(sectionAddress('/algo-dojo/system-design/', '', enabled, '/algo-dojo')).toBe('/algo-dojo/system-design')
    expect(sectionAddress('/algo-dojo/system-design/01-algoexpert', '#answer/decision-review', enabled, '/algo-dojo'))
      .toBe('/algo-dojo/system-design/01-algoexpert#answer/decision-review')
    expect(sectionAddress(kata, '#/progress', enabled, '/algo-dojo')).toBe('/algo-dojo/progress')
    expect(sectionAddress('/progress', '', enabled, '')).toBe('/progress')
  })

  it('leaves lessons and disabled sections alone', () => {
    expect(sectionAddress(kata, '#/lessons/the-drill', enabled, '/algo-dojo')).toBeUndefined()
    expect(sectionAddress(kata, '#phrase-palindrome', enabled, '/algo-dojo')).toBeUndefined()
    expect(sectionAddress(kata, '#/system-design', {systemDesign: false, progress: true}, '/algo-dojo')).toBeUndefined()
    expect(sectionAddress('/algo-dojo/progress', '', {systemDesign: true, progress: false}, '/algo-dojo')).toBeUndefined()
    expect(sectionAddress(kata, '#/drills', enabled, '/algo-dojo')).toBeUndefined()
  })

  it('reads a design path', () => {
    expect(designRoute('/algo-dojo/system-design')).toEqual({kind: 'index'})
    expect(designRoute('/system-design/library')).toEqual({kind: 'library'})
    expect(designRoute('/algo-dojo/system-design/01-algoexpert')).toEqual({kind: 'question', slug: '01-algoexpert'})
    expect(designRoute('/algo-dojo/system-design/page/principles')).toEqual({kind: 'page', slug: 'principles'})
    expect(designRoute('/algo-dojo/system-design/page/principles/queue')).toEqual({kind: 'page', slug: 'principles/queue'})
    expect(designRoute('/algo-dojo/system-design/page/principles/queue/extra')).toEqual({kind: 'missing'})
    expect(designRoute('/algo-dojo/system-design/')).toEqual({kind: 'index'})
    expect(designRoute('/algo-dojo/kata/phrase-palindrome')).toEqual({kind: 'missing'})
    expect(designRoute('/algo-dojo/system-design/page/readme/extra')).toEqual({kind: 'missing'})
  })
})
