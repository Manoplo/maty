import { MONTHS } from '../../../../data/generate-fourth-time'
import { at } from '../../../../lib/at'
import './calendar-scene.css'

export function CalendarScene() {
  return (
    <div className="fourth-calendar-scene">
      <ol>
        {MONTHS.map((month, i) => (
          <li key={month.name} className={`${month.days === 31 ? 'long' : month.days === 28 ? 'short' : ''} pop`} style={at(i * 0.15)}>
            <span>{month.name}</span>
            <b>{month.days}</b>
          </li>
        ))}
      </ol>
      <p className="pop" style={at(2.4)}>
        En un año bisiesto, febrero tiene <mark>29</mark> días
      </p>
    </div>
  )
}
