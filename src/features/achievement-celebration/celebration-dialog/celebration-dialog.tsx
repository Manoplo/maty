import { useEffect, useRef } from 'react'
import { RewardPreview } from '../../../componentes/reward-preview/reward-preview'
import type { Achievement } from '../../../data/achievements'
import { findReward } from '../../../data/rewards'
import type { Gender } from '../../../lib/saved-data'
import { playSound } from '../../../lib/sound'
import { Confetti } from './confetti/confetti'
import './celebration-dialog.css'

export function CelebrationDialog({
  achievements,
  waiting,
  gender,
  sound,
  onDismiss,
  onWear,
}: {
  achievements: Achievement[]
  /** Logros que se verán después. */
  waiting: number
  gender: Gender
  sound: boolean
  onDismiss: () => void
  onWear: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const played = useRef(false)

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
    // El foco va al título: un Intro que venía del ejercicio no debe cerrarlo.
    title.current?.focus()
    if (sound && !played.current) playSound('achievement')
    played.current = true
  }, [sound])

  const single = achievements.length === 1 ? achievements[0] : null
  const reward = single && findReward(single.reward)

  return (
    <dialog ref={ref} className="celebration" aria-labelledby="celebration-title" onClose={onDismiss}>
      <Confetti />
      <div className="card">
        <h2 id="celebration-title" ref={title} tabIndex={-1}>
          {single ? '¡Logro conseguido!' : `¡${achievements.length} logros conseguidos!`}
        </h2>
        {single && reward ? (
          <>
            <div className="prize">
              <RewardPreview reward={reward} />
            </div>
            <p className="name">{single.title[gender]}</p>
            <p>{single.description}</p>
            <p className="gift">
              Has ganado: <b>{reward.name}</b>
            </p>
          </>
        ) : (
          <ul>
            {achievements.map((a) => {
              const gift = findReward(a.reward)
              return (
                <li key={a.id}>
                  {gift && <RewardPreview reward={gift} />}
                  <b>{a.title[gender]}</b>
                  <small>{gift?.name}</small>
                </li>
              )
            })}
          </ul>
        )}
        <div className="actions">
          <button type="button" className="primary" onClick={onDismiss}>
            {waiting > 0 ? 'Ver el siguiente' : '¡Genial!'}
          </button>
          {single && (
            <button type="button" className="ghost" onClick={onWear}>
              Ponérmelo
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}
