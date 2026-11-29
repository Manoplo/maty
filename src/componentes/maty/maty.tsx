import { PixelSprite } from '../pixel-sprite/pixel-sprite'
import { MATY_PALETTE, matyRows, type Mood } from './maty.utils'
import './maty.css'

export function Maty({ mood = 'idle', className = '' }: { mood?: Mood; className?: string }) {
  return (
    <PixelSprite rows={matyRows(mood)} palette={MATY_PALETTE} className={`maty ${className}`}>
      {mood === 'idle' && (
        <g className="maty-blink">
          {[7, 15].map((x) => (
            <g key={x}>
              <rect x={x} y={6} width={2} height={1} fill={MATY_PALETTE.p} />
              <rect x={x} y={7} width={2} height={1} fill={MATY_PALETTE.e} />
            </g>
          ))}
        </g>
      )}
    </PixelSprite>
  )
}
