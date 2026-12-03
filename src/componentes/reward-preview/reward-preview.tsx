import { previewLook, type Reward } from '../../data/rewards'
import { Maty } from '../maty/maty'
import './reward-preview.css'

/** La muestra de una recompensa: el fondo, o un Maty que solo lleva esa pieza. */
export function RewardPreview({ reward }: { reward: Reward }) {
  return (
    <span className="reward-preview" aria-hidden="true">
      {reward.kind === 'background' ? (
        <span className="swatch" style={{ background: reward.css }} />
      ) : reward.kind === 'photo' ? (
        <span className="photo">
          <Maty look={previewLook(reward)} className="still" viewBox="-1 -4 26 26" />
        </span>
      ) : (
        <Maty look={previewLook(reward)} className="still" viewBox="-1 -7 26 27" />
      )}
    </span>
  )
}
