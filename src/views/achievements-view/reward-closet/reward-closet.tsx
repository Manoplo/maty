import { Avatar } from '../../../componentes/avatar/avatar'
import { Maty } from '../../../componentes/maty/maty'
import { REWARDS, type Reward } from '../../../data/rewards'
import type { CompleteProfile } from '../../../lib/saved-data'
import { RewardCard } from './reward-card/reward-card'
import './reward-closet.css'

const GROUPS: { name: string; kind: Reward['kind'] }[] = [
  { name: 'Foto de perfil', kind: 'photo' },
  { name: 'Colores', kind: 'color' },
  { name: 'Gafas', kind: 'face' },
  { name: 'Para la cabeza', kind: 'head' },
  { name: 'Para el cuello', kind: 'neck' },
  { name: 'Fondos de la foto', kind: 'background' },
]

/** Las recompensas, con candado las que faltan, y cómo queda lo que se lleva puesto. */
export function RewardCloset({
  profile,
  onWear,
}: {
  profile: CompleteProfile
  onWear: (rewardId: string) => void
}) {
  return (
    <div className="reward-closet">
      <div className="mirror">
        <figure>
          <Maty />
          <figcaption>Tu Maty</figcaption>
        </figure>
        <figure>
          <Avatar name={profile.name} color={profile.color} look={profile.look} large />
          <figcaption>Tu foto</figcaption>
        </figure>
        <p>Toca una recompensa conseguida para ponértela. Tócala otra vez para quitarla.</p>
      </div>
      {GROUPS.map(({ name, kind }) => (
        <section key={kind}>
          <h2>{name}</h2>
          <ul className="cards">
            {REWARDS.filter((r) => r.kind === kind).map((r) => (
              <RewardCard key={r.id} reward={r} profile={profile} onWear={() => onWear(r.id)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
