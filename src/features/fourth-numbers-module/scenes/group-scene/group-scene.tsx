import { Block } from '../../../../componentes/block/block'
import { TenThousand } from '../../../../componentes/ten-thousand/ten-thousand'
import { at } from '../../../../lib/at'
import './group-scene.css'

export function GroupScene() {
  return (
    <div className="fourth-group-scene">
      <span className="ten">
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="pop" style={at(n * 0.1)}>
            <Block place={0} />
          </span>
        ))}
      </span>
      <b className="pop" style={at(1.4)}>
        =
      </b>
      <span className="drop" style={at(1.6)}>
        <TenThousand />
      </span>
      <p className="pop" style={at(2)}>
        10 millares = 1 decena de millar
      </p>
    </div>
  )
}
