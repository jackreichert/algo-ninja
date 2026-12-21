import {useState} from 'react'
import {capacityAt, type StressCase} from '../../../studio-core/scenarios/stress.mjs'

const number = new Intl.NumberFormat('en-US')

export function StressPanel({data}: {data: StressCase}) {
  const [units, setUnits] = useState(data.units)
  const [incident, setIncident] = useState(false)
  const active = Math.max(0, units - (incident ? 1 : 0))
  const {capacity, shortfall, unserved, minimum} = capacityAt(data, active)
  return <section className="studio-stress" aria-label="Stress test" tabIndex={-1}>
    <div>
      <h2>Stress test</h2>
      <h3>{data.resource}</h3>
      <p>Try a hypothetical burst of {number.format(data.arrivalRate)}/s for {data.seconds} seconds.
        Each unit can handle {number.format(data.unitRate)}/s.</p>
      <label>Provisioned units <strong>{units}</strong>
        <input type="range" min={1} max={Math.max(data.units, minimum) * 2} value={units}
          onChange={e => setUnits(e.target.valueAsNumber)}/>
      </label>
      <label className="studio-check"><input type="checkbox" checked={incident}
        onChange={e => setIncident(e.target.checked)}/> Take one unit offline</label>
      <small>Assumes evenly distributed work at a fixed rate. This estimate is independent of your drawing.</small>
    </div>
    <div className="stress-result" aria-live="polite">
      <small>{active} active · {minimum} needed</small>
      <strong>{number.format(capacity)}/s</strong>
      <progress aria-label="Demand covered" value={Math.min(data.arrivalRate, capacity)} max={data.arrivalRate}/>
      <p>{shortfall ? number.format(unserved) + ' unserved over the burst. What waits or gets rejected?' : 'Demand fits. What else could limit throughput?'}</p>
    </div>
    <details><summary>Failure drill</summary><p>{data.incident}</p><p>{data.question}</p></details>
  </section>
}
