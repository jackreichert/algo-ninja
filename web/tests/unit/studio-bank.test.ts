import {expect, test} from 'vitest'
import {capacityAt, readStress} from '../../studio-core/scenarios/stress.mjs'
import {loadCourseBundle} from '../../src/studio/course/bundles'

test('Markdown-only cases get independent sketch workspaces without fabricated grades', async () => {
  const bundle = await loadCourseBundle('21-example')
  expect(bundle?.exercise.id).toBe('sketch-21-example')
  expect(bundle?.exercise.allowedTypes).toContain('cdn')
  expect(bundle?.rubric).toBeNull()
  expect(bundle?.hasReference).toBe(false)
})

test('burst calculations compare total demand to active capacity', () => {
  const sample = {
    exerciseId: 'demo', resource: 'Messages', arrivalRate: 121, unitRate: 60,
    units: 3, seconds: 30, incident: 'Lost one unit.', question: 'What can wait?',
  }
  expect(readStress(sample, 'demo')).toEqual(sample)
  expect(capacityAt(sample, 3).unserved).toBe(0)
  expect(capacityAt(sample, 2)).toEqual({capacity: 120, shortfall: 1, minimum: 3, unserved: 30})
  expect(capacityAt(sample, 0).unserved).toBe(3630)
  expect(() => readStress({...sample, unitRate: 0}, 'demo')).toThrow()
  expect(() => readStress(sample, 'other')).toThrow()
})
