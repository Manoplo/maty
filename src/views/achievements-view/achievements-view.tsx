import { useState } from 'react'
import { ACHIEVEMENTS } from '../../data/achievements'
import type { CompleteProfile } from '../../lib/saved-data'
import { AchievementList } from './achievement-list/achievement-list'
import { RewardCloset } from './reward-closet/reward-closet'
import './achievements-view.css'

const SECTIONS = { achievements: 'Logros', rewards: 'Recompensas' } as const
type Section = keyof typeof SECTIONS

export function AchievementsView({
  profile,
  onWear,
}: {
  profile: CompleteProfile
  onWear: (rewardId: string) => void
}) {
  const [section, setSection] = useState<Section>('achievements')
  const count = ACHIEVEMENTS.filter((a) => profile.achievements[a.id]).length

  return (
    <div className="achievements">
      <h1>Logros</h1>
      <p className="lead">
        Has conseguido {count} de {ACHIEVEMENTS.length}.
      </p>
      <div className="sections" role="group" aria-label="Qué ver">
        {(Object.keys(SECTIONS) as Section[]).map((s) => (
          <button key={s} type="button" aria-pressed={s === section} onClick={() => setSection(s)}>
            {SECTIONS[s]}
          </button>
        ))}
      </div>
      {section === 'achievements' ? (
        <AchievementList profile={profile} />
      ) : (
        <RewardCloset profile={profile} onWear={onWear} />
      )}
    </div>
  )
}
