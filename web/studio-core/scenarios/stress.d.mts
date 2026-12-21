export type StressCase = {
  exerciseId: string
  resource: string
  arrivalRate: number
  unitRate: number
  units: number
  seconds: number
  incident: string
  question: string
}

export function readStress(input: unknown, exerciseId: string): StressCase
export function capacityAt(data: StressCase, units: number): {
  capacity: number
  shortfall: number
  unserved: number
  minimum: number
}
