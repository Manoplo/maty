import { at } from '../../../../lib/at'
import './calendar-scene.css'

const FACTS = [
  { big: '1 hora', small: '60 minutos' },
  { big: '1 día', small: '24 horas' },
  { big: '1 semana', small: '7 días' },
  { big: '1 año', small: '12 meses' },
]

export function CalendarScene() {
  return (
    <ul className="calendar-scene">
      {FACTS.map(({ big, small }, i) => (
        <li key={big} className="drop" style={at(0.3 + i * 0.9)}>
          <b>{big}</b>
          <span>=</span>
          <strong>{small}</strong>
        </li>
      ))}
    </ul>
  )
}
