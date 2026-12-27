import { SolidFigure } from '../../../../componentes/solid-figure/solid-figure'
import { at } from '../../../../lib/at'
import './parts-scene.css'

const ROWS = [
  { name: 'Caras', count: 6, note: 'las superficies planas' },
  { name: 'Aristas', count: 12, note: 'donde se juntan dos caras' },
  { name: 'Vértices', count: 8, note: 'donde se juntan las aristas' },
]

export function PartsScene() {
  return (
    <div className="fourth-solid-parts-scene">
      <SolidFigure solid="cube" vertices label="Un cubo con sus vértices marcados" delay={0.2} />
      <ul>
        {ROWS.map((row, i) => (
          <li key={row.name} className="pop" style={at(1.2 + i * 1.1)}>
            <b>{row.count}</b>
            <span>
              <strong>{row.name}</strong> · {row.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
