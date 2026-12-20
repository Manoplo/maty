import { at } from '../../../../lib/at'
import { DepthPicture } from '../../depth-picture/depth-picture'
import './depth-scene.css'

export function DepthScene() {
  return (
    <div className="first-depth">
      <figure className="pop" style={at(0.3)}>
        <DepthPicture thing="fish" place="delante" label="Un pez delante de la caja" />
        <figcaption>delante</figcaption>
      </figure>
      <figure className="pop" style={at(1.6)}>
        <DepthPicture thing="fish" place="detrás" label="Un pez detrás de la caja" />
        <figcaption>detrás</figcaption>
      </figure>
    </div>
  )
}
