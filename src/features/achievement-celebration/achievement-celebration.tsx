import { useEffect, useState } from 'react'
import type { Achievement } from '../../data/achievements'
import type { Gender } from '../../lib/saved-data'
import { CelebrationDialog } from './celebration-dialog/celebration-dialog'

/** Margen para que se vea el acierto antes de que salte la celebración. */
const DELAY = 900
/** Con más logros pendientes se celebran todos juntos. */
const ONE_BY_ONE = 3

export function AchievementCelebration({
  pending,
  gender,
  sound,
  onSeen,
  onAdopt,
}: {
  /** Logros por celebrar; al menos uno. */
  pending: Achievement[]
  gender: Gender
  sound: boolean
  onSeen: (ids: string[]) => void
  /** Cierra el logro estrenando lo que trae. */
  onAdopt: (achievementId: string) => void
}) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), DELAY)
    return () => clearTimeout(timer)
  }, [])

  if (!ready) return null
  const shown = pending.length > ONE_BY_ONE ? pending : pending.slice(0, 1)

  return (
    <CelebrationDialog
      key={shown.map((a) => a.id).join()}
      achievements={shown}
      waiting={pending.length - shown.length}
      gender={gender}
      sound={sound}
      onDismiss={() => onSeen(shown.map((a) => a.id))}
      onAdopt={() => onAdopt(shown[0].id)}
    />
  )
}
