export function parseExercise(input: unknown):
  | {ok: true, exercise: {id: string, allowedTypes: readonly string[]}}
  | {ok: false, errors: {message: string}[]}

export function parseRubric(input: unknown):
  | {
      ok: true
      rubric: {
        rubricVersion: number
        exerciseId: string
        rules: {id: string, requirement: string, hints?: readonly string[]}[]
      }
    }
  | {ok: false, errors: {message: string}[]}
