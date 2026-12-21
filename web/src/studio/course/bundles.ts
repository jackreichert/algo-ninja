import {componentRegistry} from '../../../studio-core/model/registry.mjs'
import {readStress, type StressCase} from '../../../studio-core/scenarios/stress.mjs'
import {useEffect, useState} from 'react'
import {parseExercise, parseRubric} from '../../../studio-core/model/exercise.mjs'
import type {DraftExercise} from '../canvas/commands'

type JsonModule = {default: unknown}
type Loader = () => Promise<JsonModule>

const exerciseFiles = import.meta.glob('../../../../system-designs/*/exercise.json') as Record<string, Loader>
const rubricFiles = import.meta.glob('../../../../system-designs/*/rubric.json') as Record<string, Loader>
const referenceFiles = import.meta.glob('../../../../system-designs/*/reference-design.json') as Record<string, Loader>
const stressFiles = import.meta.glob('../../../../system-designs/*/stress.json') as Record<string, Loader>
const scenarioFiles = import.meta.glob('../../../../system-designs/*/scenarios.json') as Record<string, Loader>

export type LoadedBundle = {
  exercise: DraftExercise
  rubric: unknown
  rubricVersion: number
  capacity: boolean
  stress?: StressCase
  hasReference: boolean
}

export type BundleState =
  | {status: 'loading'}
  | {status: 'missing'}
  | ({status: 'ready'} & LoadedBundle)

function fileKey(files: Record<string, unknown>, slug: string, name: string): string | undefined {
  const suffix = `/${slug}/${name}`
  return Object.keys(files).find(path => path.endsWith(suffix))
}

export function hasCapacityScenario(slug: string): boolean {
  return fileKey(scenarioFiles, slug, 'scenarios.json') !== undefined
}

export async function loadCourseBundle(slug: string): Promise<LoadedBundle | null> {
  const exerciseKey = fileKey(exerciseFiles, slug, 'exercise.json')
  const rubricKey = fileKey(rubricFiles, slug, 'rubric.json')
  // A Markdown-only question still gets an ungraded workspace.
  if (!exerciseKey && !rubricKey && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && slug.length <= 57) {
    return {
      exercise: {id: 'sketch-' + slug, allowedTypes: componentRegistry().types.map(t => t.key)},
      rubric: null, rubricVersion: 1, capacity: false, hasReference: false,
    }
  }
  if (!exerciseKey || !rubricKey) return null
  const [exerciseModule, rubricModule] = await Promise.all([
    exerciseFiles[exerciseKey](),
    rubricFiles[rubricKey](),
  ])
  const exercise = parseExercise(exerciseModule.default)
  const rubric = parseRubric(rubricModule.default)
  if (!exercise.ok || !rubric.ok) return null
  if (rubric.rubric.exerciseId !== exercise.exercise.id) return null
  const stressKey = fileKey(stressFiles, slug, 'stress.json')
  return {
    stress: stressKey ? readStress((await stressFiles[stressKey]()).default, exercise.exercise.id) : undefined,
    hasReference: !!fileKey(referenceFiles, slug, 'reference-design.json'),
    exercise: {
      id: exercise.exercise.id,
      allowedTypes: [...exercise.exercise.allowedTypes],
    },
    rubric: rubricModule.default,
    rubricVersion: rubric.rubric.rubricVersion,
    capacity: hasCapacityScenario(slug),
  }
}

export function loadReferenceDesign(slug: string): Promise<unknown> {
  const key = fileKey(referenceFiles, slug, 'reference-design.json')
  if (!key) return Promise.reject(new Error('missing reference'))
  return referenceFiles[key]().then(module => module.default)
}

export function useCourseBundle(slug: string): BundleState {
  const [state, setState] = useState<BundleState>({status: 'loading'})
  useEffect(() => {
    let live = true
    setState({status: 'loading'})
    loadCourseBundle(slug).then(bundle => {
      if (!live) return
      setState(bundle ? {status: 'ready', ...bundle} : {status: 'missing'})
    }, () => {
      if (live) setState({status: 'missing'})
    })
    return () => { live = false }
  }, [slug])
  return state
}
