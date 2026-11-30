import type { Module } from '../../data/curriculum'
import { AlbumSlot } from './album-slot/album-slot'
import './album.css'

export function Album({
  modules,
  done,
  started,
  fresh,
  onOpen,
  onPeelEnd,
}: {
  modules: Module[]
  done: string[]
  started: string[]
  fresh: string | null
  onOpen: (m: Module) => void
  onPeelEnd: () => void
}) {
  const next = modules.find((m) => !done.includes(m.id))

  return (
    <ul className="album">
      {modules.map((m, i) => {
        const isDone = done.includes(m.id)
        const isNext = next?.id === m.id
        const state = isDone ? 'done' : isNext ? 'next' : 'empty'
        return (
          <AlbumSlot
            key={m.id}
            module={m}
            index={i}
            state={state}
            started={started.includes(m.id)}
            fresh={fresh === m.id}
            onOpen={() => onOpen(m)}
            onPeelEnd={onPeelEnd}
          />
        )
      })}
    </ul>
  )
}
