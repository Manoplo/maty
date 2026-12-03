import { at } from '../../../../../lib/at'
import './folding-cube.css'

/** Un desarrollo en cruz que se levanta hasta cerrar el cubo. */
export function FoldingCube({ delay }: { delay: number }) {
  return (
    <div className="folding-cube" style={at(delay)} role="img" aria-label="Seis cuadrados que se doblan hasta formar un cubo">
      <div className="floor">
        <i className="north">
          <i className="lid" />
        </i>
        <i className="south" />
        <i className="west" />
        <i className="east" />
      </div>
    </div>
  )
}
