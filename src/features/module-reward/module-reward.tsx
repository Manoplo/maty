import { MatySays } from '../../componentes/maty-says/maty-says'
import { Sticker } from '../../componentes/sticker/sticker'
import { MATY_LINES } from '../../data/maty-lines'
import { SERIES } from '../../lib/module-session'
import './module-reward.css'

export function ModuleReward({
  index,
  title,
  score,
  onCollect,
}: {
  index: number
  title: string
  score: number
  onCollect: () => void
}) {
  return (
    <section className="module-reward">
      <h2>¡Conseguido!</h2>
      <div className="prize">
        <Sticker index={index} title={title} />
      </div>
      <MatySays mood="happy">
        <p>
          Has acertado {score} de {SERIES}. {MATY_LINES.reward}
        </p>
      </MatySays>
      <button type="button" className="primary" onClick={onCollect} autoFocus>
        Pegar en mi álbum
      </button>
    </section>
  )
}
