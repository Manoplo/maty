import { Block } from '../../../../componentes/block/block'
import { at } from '../../../../lib/at'
import './group-scene.css'

export function GroupScene() {
  return (
    <div className="first-group-scene" role="img" aria-label="Diez cubos forman una barra, que es una decena">
      <span className="cubes">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="pop" style={at(0.2 + i * 0.15)}>
            <Block place={3} />
          </span>
        ))}
      </span>
      <b className="pop" style={at(2)}>
        =
      </b>
      <span className="drop" style={at(2.3)}>
        <Block place={2} />
      </span>
      <p className="pop" style={at(2.8)}>
        10 unidades = 1 decena
      </p>
    </div>
  )
}
