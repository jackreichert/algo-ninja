export function readStress(input, exerciseId) {
  const data = input
  if (!data || Object.keys(data).length !== 8 || data.exerciseId !== exerciseId ||
    ![data.resource, data.incident, data.question].every(s => typeof s === 'string' && s.trim()) ||
    ![data.arrivalRate, data.unitRate, data.units, data.seconds].every(n => Number.isSafeInteger(n) && n > 0 && n <= 1e9) ||
    data.units > 10000 || !Number.isSafeInteger(data.arrivalRate * data.seconds)) {
    throw new Error('Invalid stress exercise for ' + exerciseId)
  }
  return data
}

export function capacityAt(data, units) {
  const capacity = data.unitRate * units
  const shortfall = Math.max(0, data.arrivalRate - capacity)
  return {capacity, shortfall, unserved: shortfall * data.seconds, minimum: Math.ceil(data.arrivalRate / data.unitRate)}
}
