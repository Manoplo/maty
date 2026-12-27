import { MEASURES } from '../../../../data/generate-fourth-capacity'
import { at } from '../../../../lib/at'
import './ladder-scene.css'

export function LadderScene() {
  return (
    <div className="fourth-capacity-ladder-scene">
      {MEASURES.map((measure, m) => (
        <section key={measure.noun}>
          <h3 className="pop" style={at(m * 3.2)}>
            {measure.noun[0].toUpperCase() + measure.noun.slice(1)}
          </h3>
          <ol>
            {measure.units.map((unit, i) => (
              <li key={unit.abbr} className={`${i === 3 ? 'base ' : ''}pop`} style={at(m * 3.2 + 0.3 + i * 0.3)}>
                <b>{unit.abbr}</b>
                <span>{unit.name}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
