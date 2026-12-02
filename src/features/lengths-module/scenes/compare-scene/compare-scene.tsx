import { at } from '../../../../lib/at'
import './compare-scene.css'

// 2 m y 150 cm dibujados a la misma escala: se ve cuál es más larga antes de decirlo.
export function CompareScene() {
  return (
    <div className="lengths-compare">
      <div className="bars" role="img" aria-label="Dos barras a la misma escala: 2 metros y 150 centímetros">
        <div className="row">
          <span className="bar long" style={at(0.3)}>
            2 m
          </span>
          <small className="pop" style={at(1.6)}>
            = 200 cm
          </small>
        </div>
        <div className="row">
          <span className="bar short" style={at(0.9)}>
            150 cm
          </span>
        </div>
      </div>
      <p className="verdict pop" style={at(2.6)}>
        200 cm &gt; 150 cm
      </p>
      <p className="pop" style={at(3.2)}>
        Así que 2 m es más largo.
      </p>
    </div>
  )
}
