import { findReward, type Look } from '../../data/rewards'
import { Maty } from '../maty/maty'
import { photoViewBox } from './avatar.utils'
import './avatar.css'

/** La foto de un perfil: su inicial o su Maty, sobre su color o el fondo que lleve. */
export function Avatar({
  name,
  color,
  look,
  large = false,
}: {
  name: string
  color: string
  look: Look
  large?: boolean
}) {
  const reward = findReward(look.background)
  const css = reward?.kind === 'background' ? reward.css : undefined

  return (
    <i className={`avatar ${large ? 'lg' : ''} ${css ? 'scene' : ''}`} style={{ background: css ?? color }}>
      {look.photo ? <Maty look={look} viewBox={photoViewBox(look)} className="still" /> : name[0]}
    </i>
  )
}
