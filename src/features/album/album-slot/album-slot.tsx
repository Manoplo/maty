import { useEffect, useRef } from 'react'
import { Play } from '../../../componentes/icons/play'
import { Sticker } from '../../../componentes/sticker/sticker'
import type { Module } from '../../../data/curriculum'
import './album-slot.css'

export function AlbumSlot({
  module: m,
  index,
  state,
  started,
  fresh,
  onOpen,
  onPeelEnd,
}: {
  module: Module
  index: number
  state: 'done' | 'next' | 'empty'
  /** Tiene un recorrido a medias. */
  started: boolean
  fresh: boolean
  onOpen: () => void
  onPeelEnd: () => void
}) {
  const ref = useRef<HTMLLIElement>(null)
  // El cromo recién ganado debe verse pegar.
  useEffect(() => {
    if (fresh) ref.current?.scrollIntoView({ block: 'center' })
  }, [fresh])

  const resumable = started && state !== 'done'
  const status = state === 'done' ? 'Cromo pegado' : resumable ? 'A medias' : state === 'next' ? 'Toca ahora' : 'Pendiente'

  return (
    <li ref={ref}>
      <button
        type="button"
        className={`slot ${state}`}
        onClick={onOpen}
        aria-label={`Hueco ${index + 1}: ${m.title}. ${status}`}
      >
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        <span className="title">{m.title}</span>
        {state === 'done' && <Sticker index={index} title={m.title} fresh={fresh} onPeelEnd={onPeelEnd} />}
        {(state === 'next' || resumable) && (
          <span className="play">
            <Play />
            {resumable ? 'Seguir' : 'Empezar'}
          </span>
        )}
      </button>
    </li>
  )
}
