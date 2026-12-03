import { Lock } from '../../../../componentes/icons/lock'
import { RewardPreview } from '../../../../componentes/reward-preview/reward-preview'
import { ACHIEVEMENTS } from '../../../../data/achievements'
import { isEquipped, type Reward } from '../../../../data/rewards'
import { hasReward, type CompleteProfile } from '../../../../lib/saved-data'
import './reward-card.css'

export function RewardCard({
  reward,
  profile,
  onWear,
}: {
  reward: Reward
  profile: CompleteProfile
  onWear: () => void
}) {
  const achievement = ACHIEVEMENTS.find((a) => a.reward === reward.id)
  const title = achievement?.title[profile.gender]

  if (!hasReward(profile, reward.id)) {
    const hidden = achievement?.secret
    return (
      <li className="reward-card locked">
        <span className="sample">
          {hidden ? <span className="blank" /> : <RewardPreview reward={reward} />}
          <Lock />
        </span>
        <span className="text">
          <b>{hidden ? 'Recompensa secreta' : reward.name}</b>
          <small>{hidden ? 'Logro secreto' : `Logro: ${title}. ${achievement?.description}`}</small>
        </span>
      </li>
    )
  }

  const worn = isEquipped(profile.look, reward)
  return (
    <li className="reward-card">
      <button type="button" aria-pressed={worn} onClick={onWear}>
        <span className="sample">
          <RewardPreview reward={reward} />
        </span>
        <span className="text">
          <b>{reward.name}</b>
          <small>Logro: {title}</small>
          <em>{worn ? 'Puesto' : 'Ponérmelo'}</em>
        </span>
      </button>
    </li>
  )
}
