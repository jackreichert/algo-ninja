import {useRef, useState} from 'react'
import type {StudioDraft} from '../../../studio-core/model/draft.mjs'
import {
  applyDraft,
  beginCheck,
  checkStructure,
  completeCheck,
  openReview,
  type ReviewModel,
} from './session'

export function useReview(draft: StudioDraft, rubric: unknown, rubricVersion: number) {
  const rubricRef = useRef(rubric)
  rubricRef.current = rubric
  const modelRef = useRef<ReviewModel | null>(null)
  if (modelRef.current === null) modelRef.current = openReview(draft, rubricVersion)
  const synced = applyDraft(modelRef.current, draft, rubricVersion)
  modelRef.current = synced
  const [epoch, setEpoch] = useState(0)
  void epoch

  function refresh() {
    setEpoch(value => value + 1)
  }

  function check() {
    const started = beginCheck(modelRef.current as ReviewModel)
    modelRef.current = started.model
    refresh()
    const request = started.request
    const snapshot = draft
    void checkStructure(snapshot, rubricRef.current).then(outcome => {
      const next = completeCheck(modelRef.current as ReviewModel, request, outcome)
      if (next === modelRef.current) return
      modelRef.current = next
      refresh()
    })
  }

  return {model: synced, check}
}
