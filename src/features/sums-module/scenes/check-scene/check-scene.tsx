import { at } from '../../../../lib/at'
import './check-scene.css'

export function CheckScene() {
  return (
    <div className="check-scene" role="img" aria-label="Para comprobar 532 menos 178 igual a 354, se suma 354 y 178: sale 532">
      <p className="pop">
        <b className="mark" style={at(3.4)}>
          532
        </b>{' '}
        − 178 = 354
      </p>
      <p className="note pop" style={at(1.2)}>
        Se comprueba sumando:
      </p>
      <p className="drop" style={at(2)}>
        354 + 178 ={' '}
        <b className="mark" style={at(3.4)}>
          532
        </b>
      </p>
      <p className="note pop" style={at(4)}>
        Sale el número de arriba: ¡está bien!
      </p>
    </div>
  )
}
