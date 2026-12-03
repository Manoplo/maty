import { Lock } from '../../../../componentes/icons/lock'
import { RewardPreview } from '../../../../componentes/reward-preview/reward-preview'
import { achievementProgress, type Achievement } from '../../../../data/achievements'
import { findReward } from '../../../../data/rewards'
import { themeOf } from '../../../../data/themes'
import type { CompleteProfile } from '../../../../lib/saved-data'
import './achievement-card.css'

export function AchievementCard({ achievement: a, profile }: { achievement: Achievement; profile: CompleteProfile }) {
  const got = !!profile.achievements[a.id]
  const hidden = a.secret && !got
  const reward = findReward(a.reward)
  const theme = themeOf(a.id)
  const { current, goal } = achievementProgress(profile, a)

  return (
    <li className={got ? 'achievement-card got' : 'achievement-card'}>
      {hidden || !reward ? (
        <span className="mystery">
          <Lock />
        </span>
      ) : (
        <RewardPreview reward={reward} />
      )}
      <div>
        <h3>{hidden ? 'Logro secreto' : a.title[profile.gender]}</h3>
        <p>{hidden ? 'Sigue practicando para descubrirlo. Esconde un tema nuevo.' : a.description}</p>
        {got && theme && <p>Tema {theme.name}, en tus ajustes.</p>}
        <p className="state">{got ? 'Conseguido' : hidden ? 'Por descubrir' : `Llevas ${current} de ${goal}`}</p>
      </div>
    </li>
  )
}
