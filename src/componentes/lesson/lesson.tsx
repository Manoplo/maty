import { useEffect, useRef } from 'react'
import type { Module } from '../../data/curriculum'
import { Maty } from '../maty/maty'
import './lesson.css'

export function Lesson({
  module: m,
  done,
  onClose,
  onMaster,
}: {
  module: Module
  done: boolean
  onClose: () => void
  onMaster: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} className="lesson" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <Maty mood={done ? 'happy' : 'idle'} />
      <h2>{m.title}</h2>
      <p>La animación y los ejercicios de este módulo todavía no están hechos.</p>
      <p className="hint">Mientras tanto puedes probar cómo se pega el cromo.</p>
      <div className="actions">
        <button type="button" className="primary" onClick={onMaster} disabled={done}>
          {done ? 'Cromo ya pegado' : 'Pegar cromo (prueba)'}
        </button>
        <button type="button" className="ghost" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </dialog>
  )
}
