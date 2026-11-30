import { useState } from 'react'
import { formatNumber } from '../../lib/format-number'
import { DigitKeys } from '../digit-keys/digit-keys'
import './number-pad.css'

const MAX_DIGITS = 4

/** Respuesta numérica de hasta cuatro cifras. */
export function NumberPad({ locked, onSubmit }: { locked: boolean; onSubmit: (n: number) => void }) {
  const [value, setValue] = useState('')

  return (
    <div className="number-pad">
      <output aria-label="Tu respuesta">{value ? formatNumber(Number(value)) : '\u00a0'}</output>
      <DigitKeys
        locked={locked}
        canErase={value !== ''}
        canSubmit={value !== ''}
        onDigit={(digit) =>
          setValue((v) => (v.length >= MAX_DIGITS || (v === '' && digit === '0') ? v : v + digit))
        }
        onErase={() => setValue((v) => v.slice(0, -1))}
        onSubmit={() => onSubmit(Number(value))}
      />
    </div>
  )
}
