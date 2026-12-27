import { useState } from 'react'
import { formatNumber } from '../../lib/format-number'
import { DigitKeys } from '../digit-keys/digit-keys'
import './number-pad.css'

/** Respuesta numérica de hasta cuatro cifras, o las que se indiquen. */
export function NumberPad({
  locked,
  maxDigits = 4,
  onSubmit,
}: {
  locked: boolean
  maxDigits?: number
  onSubmit: (n: number) => void
}) {
  const [value, setValue] = useState('')

  return (
    <div className="number-pad">
      <output aria-label="Tu respuesta">{value ? formatNumber(Number(value)) : '\u00a0'}</output>
      <DigitKeys
        locked={locked}
        canErase={value !== ''}
        canSubmit={value !== ''}
        onDigit={(digit) =>
          setValue((v) => (v.length >= maxDigits || (v === '' && digit === '0') ? v : v + digit))
        }
        onErase={() => setValue((v) => v.slice(0, -1))}
        onSubmit={() => onSubmit(Number(value))}
      />
    </div>
  )
}
