import { HundredGrid } from '../../../../componentes/hundred-grid/hundred-grid'
import { at } from '../../../../lib/at'
import './grid-scene.css'

export function GridScene() {
  return (
    <div className="fourth-grid-scene">
      {[
        { painted: 30, text: '3 décimas = 0,3', delay: 0.3 },
        { painted: 35, text: '35 centésimas = 0,35', delay: 3 },
      ].map((grid) => (
        <figure key={grid.painted}>
          <HundredGrid painted={grid.painted} label={grid.text} delay={grid.delay} />
          <figcaption className="pop" style={at(grid.delay + 1.6)}>
            {grid.text}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
