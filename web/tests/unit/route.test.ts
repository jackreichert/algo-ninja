import {describe, expect, it} from 'vitest'
import {appBase, kataPath, kataSlugFromPath} from '../../src/route'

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
