import { useEffect, useRef } from 'react'
import './digit-keys.css'

const KEYS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']

/** Teclas numéricas en pantalla; también atiende al teclado físico. */
export function DigitKeys({
  locked,
  comma = false,
  canErase,
  canSubmit,
  onDigit,
  onErase,
  onSubmit,
  onMove,
}: {
  locked: boolean
  /** Añade la tecla de la coma decimal: se envía como `,` por `onDigit`. */
  comma?: boolean
  canErase: boolean
  canSubmit: boolean
  onDigit: (digit: string) => void
  onErase: () => void
  onSubmit: () => void
  /** Flechas del teclado: -1 izquierda, 1 derecha. */
  onMove?: (direction: -1 | 1) => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (locked) return
    const onKey = (e: KeyboardEvent) => {
      const keys = ref.current
      // Mientras se vuelve a ver una explicación, el teclado está oculto.
      if (!keys || keys.closest('[hidden]') || e.ctrlKey || e.metaKey || e.altKey) return
      // Los selectores conservan sus propias teclas, y los diálogos abiertos encima, también.
      if (e.target instanceof HTMLInputElement || (e.target as Element).closest?.('dialog')) return
      if (/^\d$/.test(e.key)) onDigit(e.key)
      else if (comma && (e.key === ',' || e.key === '.')) onDigit(',')
      else if (e.key === 'Backspace') onErase()
      else if (onMove && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault()
        onMove(e.key === 'ArrowLeft' ? -1 : 1)
      } else if (e.key === 'Enter') {
        // Con el foco en un botón ajeno a la respuesta, Enter sigue siendo de ese botón.
        const button = e.target instanceof HTMLButtonElement ? e.target : null
        if (button && !keys.contains(button) && !button.dataset.answer) return
        e.preventDefault()
        if (canSubmit) onSubmit()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="digit-keys" ref={ref}>
      <div className="keys">
        {KEYS.map((digit) => (
          <button key={digit} type="button" className="ghost" disabled={locked} onClick={() => onDigit(digit)}>
            {digit}
          </button>
        ))}
        {comma && (
          <button type="button" className="ghost" disabled={locked} aria-label="coma" onClick={() => onDigit(',')}>
            ,
          </button>
        )}
        <button
          type="button"
          className={`ghost erase${comma ? ' wide' : ''}`}
          disabled={locked || !canErase}
          onClick={onErase}
        >
          Borrar
        </button>
      </div>
      <button type="button" className="primary" disabled={locked || !canSubmit} onClick={onSubmit}>
        Comprobar
      </button>
    </div>
  )
}
