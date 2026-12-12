import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './join-scene.css'

export function JoinScene() {
  return (
    <div className="join-scene">
      <div>
        <Counters thing="apple" count={3} delay={0.2} />
        <span className="slide" style={{ ...at(1.4), ['--from' as string]: '4rem' }}>
          <Counters thing="apple" count={2} />
        </span>
      </div>
      <b className="pop" style={at(2.8)}>
        Hay 5
      </b>
    </div>
  )
}
