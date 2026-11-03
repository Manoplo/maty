import { Motif } from '../../../componentes/icons/motif'
import { PenOutline } from '../../../componentes/icons/pen-outline'
import { Play } from '../../../componentes/icons/play'
import { SWATCHES } from '../../../data/swatches'
import type { Module } from '../../../data/curriculum'
import './album-slot.css'

const SIDE = ['left', 'right'] as const

export function AlbumSlot({
  module: m,
  index,
  state,
  fresh,
  onOpen,
  onPeelEnd,
}: {
  module: Module
  index: number
  state: 'done' | 'next' | 'empty'
  fresh: boolean
  onOpen: () => void
  onPeelEnd: () => void
}) {
  return (
    <li>
      <button
        type="button"
        className={`slot ${state}`}
        onClick={onOpen}
        aria-label={`Hueco ${index + 1}: ${m.title}. ${state === 'done' ? 'Cromo pegado' : state === 'next' ? 'Toca ahora' : 'Pendiente'}`}
      >
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        <span className="title">{m.title}</span>
        {state === 'done' && (
          <span
            className={`sticker side-${SIDE[index % 2]} c${index % SWATCHES.length} ${fresh ? 'peel' : ''}`}
            onAnimationEnd={onPeelEnd}
          >
            <Motif index={index} />
            <b>{String(index + 1).padStart(2, '0')}</b>
            <em>{m.title}</em>
          </span>
        )}
        {state === 'next' && (
          <>
            <PenOutline />
            <span className="play">
              <Play />
              Ver la animación
            </span>
          </>
        )}
      </button>
    </li>
  )
}
