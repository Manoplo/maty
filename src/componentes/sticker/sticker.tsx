import { SWATCHES } from '../../data/swatches'
import { Motif } from '../icons/motif'
import './sticker.css'

/** El cromo de un módulo. Ocupa el contenedor posicionado que lo envuelve. */
export function Sticker({
  index,
  title,
  fresh = false,
  onPeelEnd,
}: {
  index: number
  title: string
  /** Recién ganado: se pega con animación. */
  fresh?: boolean
  onPeelEnd?: () => void
}) {
  return (
    <span className={`sticker c${index % SWATCHES.length} ${fresh ? 'peel' : ''}`} onAnimationEnd={onPeelEnd}>
      <Motif index={index} />
      <b>{String(index + 1).padStart(2, '0')}</b>
      <em>{title}</em>
    </span>
  )
}
