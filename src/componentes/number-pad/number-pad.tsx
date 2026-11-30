import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '../../lib/format-number'
import './number-pad.css'

const MAX_DIGITS = 4
const KEYS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']

/** Teclado numérico en pantalla; también admite el teclado físico. */
export function NumberPad({ locked, onSubmit }: { locked: boolean; onSubmit: (n: number) => void }) {
  const [value, setValue] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  const type = (digit: string) =>
    setValue((v) => (v.length >= MAX_DIGITS || (v === '' && digit === '0') ? v : v + digit))
  const erase = () => setValue((v) => v.slice(0, -1))
  const submit = () => {
    if (value) onSubmit(Number(value))
  }

  useEffect(() => {
    if (locked) return
    const onKey = (e: KeyboardEvent) => {
      const pad = ref.current
      // Mientras se vuelve a ver la explicación, el teclado está oculto.
      if (!pad || pad.closest('[hidden]') || e.ctrlKey || e.metaKey || e.altKey) return
      if (/^\d$/.test(e.key)) type(e.key)
      else if (e.key === 'Backspace') erase()
      else if (e.key === 'Enter') {
        // Con el foco en un botón de fuera, Enter sigue siendo de ese botón.
        if (e.target instanceof HTMLButtonElement && !pad.contains(e.target)) return
        e.preventDefault()
        submit()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="number-pad" ref={ref}>
      <output aria-label="Tu respuesta">{value ? formatNumber(Number(value)) : ' '}</output>
      <div className="keys">
        {KEYS.map((digit) => (
          <button key={digit} type="button" className="ghost" disabled={locked} onClick={() => type(digit)}>
            {digit}
          </button>
        ))}
        <button type="button" className="ghost erase" disabled={locked || !value} onClick={erase}>
          Borrar
        </button>
      </div>
      <button type="button" className="primary" disabled={locked || !value} onClick={submit}>
        Comprobar
      </button>
    </div>
  )
}
