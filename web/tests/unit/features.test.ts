import {expect, test} from 'vitest'
import {resolveFeatures} from '../../features'

test('local previews include design and Pages excludes it', () => {
  expect(resolveFeatures({}).flags.systemDesign).toBe(true)
  expect(resolveFeatures({DOJO_PROFILE: 'production'}).flags.systemDesign).toBe(false)
})

test('explicit overrides apply only to that build', () => {
  expect(resolveFeatures({DOJO_FEATURE_systemDesign: 'false'}).flags.systemDesign).toBe(false)
  expect(resolveFeatures({DOJO_PROFILE: 'production', DOJO_FEATURE_systemDesign: 'true'}).flags.systemDesign).toBe(true)
  expect(resolveFeatures({DOJO_PROFILE: 'production'}).flags.systemDesign).toBe(false)
})

test.each([{DOJO_PROFILE: 'prod'}, {DOJO_FEATURE_wrong: 'true'}, {DOJO_FEATURE_systemDesign: '0'}])(
  'reject ambiguous configuration %j', env => expect(() => resolveFeatures(env)).toThrow(),
)

test('progress can ship independently of the studio', () => {
  expect(resolveFeatures({}).flags.progress).toBe(true)
  expect(resolveFeatures({DOJO_PROFILE: 'production'}).flags.progress).toBe(false)
  const {flags} = resolveFeatures({DOJO_PROFILE: 'production', DOJO_FEATURE_progress: 'true'})
  expect(flags.progress).toBe(true)
  expect(flags.systemDesign).toBe(false)
})
