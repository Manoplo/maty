import { LENGTH_UNITS } from '../../../../data/generate-fourth-lengths'
import { at } from '../../../../lib/at'
import './ladder-scene.css'

export function LadderScene() {
  return (
    <ol className="fourth-ladder-scene">
      {LENGTH_UNITS.map((unit, i) => (
        <li key={unit.abbr} className={`${unit.abbr === 'm' ? 'base ' : ''}pop`} style={at(i * 0.5)}>
          <b>{unit.abbr}</b>
          <span>{unit.name}</span>
          {i < LENGTH_UNITS.length - 1 && <i aria-hidden="true">×10 ↓</i>}
        </li>
      ))}
    </ol>
  )
}
