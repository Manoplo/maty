import { useContext } from 'react'
import type { Look } from '../../data/rewards'
import { PixelSprite } from '../pixel-sprite/pixel-sprite'
import { MatyArt } from './maty-art/maty-art'
import { MatyLookContext } from './maty-look-context'
import { lookArt, lookPalette, lookTop, matyRows, type Mood } from './maty.utils'
import './maty.css'

export function Maty({
  mood = 'idle',
  className = '',
  look,
  viewBox,
}: {
  mood?: Mood
  className?: string
  /** Por defecto, el aspecto del perfil que juega. */
  look?: Look
  viewBox?: string
}) {
  const current = useContext(MatyLookContext)
  const worn = look ?? current
  const rows = matyRows(mood)
  const palette = lookPalette(worn)
  const top = lookTop(worn)

  return (
    <PixelSprite
      rows={rows}
      palette={palette}
      className={`maty ${className}`}
      viewBox={viewBox ?? `0 ${top} ${rows[0].length} ${rows.length - top}`}
    >
      {mood === 'idle' && (
        <g className="maty-blink">
          {[7, 15].map((x) => (
            <g key={x}>
              <rect x={x} y={6} width={2} height={1} fill={palette.p} />
              <rect x={x} y={7} width={2} height={1} fill={palette.e} />
            </g>
          ))}
        </g>
      )}
      {lookArt(worn).map((art, i) => (
        <MatyArt key={i} art={art} />
      ))}
    </PixelSprite>
  )
}
