import { Lock } from '../../../../componentes/icons/lock'
import { patternUrl, type Theme } from '../../../../data/themes'
import './theme-card.css'

/** Un tema en miniatura: barra, fondo con sus dibujos y dos cromos. */
export function ThemeCard({
  theme: { name, palette, pattern },
  locked,
  chosen,
  onChoose,
}: {
  theme: Theme
  /** Secreto aún sin ganar: no se enseña ni su nombre. */
  locked: boolean
  chosen: boolean
  onChoose: () => void
}) {
  return (
    <li className="theme-card">
      <button type="button" aria-pressed={chosen} disabled={locked} onClick={onChoose}>
        {locked ? (
          <span className="mini secret">
            <Lock />
          </span>
        ) : (
          <span className="mini" style={{ background: `${palette.page} ${patternUrl(pattern)}` }} aria-hidden="true">
            <i style={{ background: palette.water }} />
            <b style={{ background: palette.tints[0] }} />
            <b style={{ background: palette.tints[2] }} />
          </span>
        )}
        <span>{locked ? 'Tema secreto' : name}</span>
      </button>
    </li>
  )
}
