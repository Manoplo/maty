import { ACHIEVEMENTS, GROUP_NAMES, GROUPS } from '../../../data/achievements'
import type { CompleteProfile } from '../../../lib/saved-data'
import { AchievementCard } from './achievement-card/achievement-card'

export function AchievementList({ profile }: { profile: CompleteProfile }) {
  return (
    <>
      {GROUPS.map((group) => (
        <section key={group}>
          <h2>{GROUP_NAMES[group]}</h2>
          <ul className="cards">
            {ACHIEVEMENTS.filter((a) => a.group === group).map((a) => (
              <AchievementCard key={a.id} achievement={a} profile={profile} />
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
