import { at } from '../../../../lib/at'
import './types-scene.css'

const COLUMNS = [
  { title: 'Cualitativos', items: ['El color del pelo', 'El sabor de un helado', 'La mascota favorita'] },
  { title: 'Cuantitativos', items: ['La altura de una persona', 'El número de hermanos', 'La temperatura de hoy'] },
]

export function TypesScene() {
  return (
    <div className="fourth-types-scene">
      {COLUMNS.map((column, c) => (
        <section key={column.title}>
          <h3 className="pop" style={at(c * 2.2)}>
            {column.title}
          </h3>
          <ul>
            {column.items.map((item, i) => (
              <li key={item} className="pop" style={at(c * 2.2 + 0.5 + i * 0.4)}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
