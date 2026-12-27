import { useState } from 'react'
import { parseDecimal } from '../../lib/format-decimal'
import { DigitKeys } from '../digit-keys/digit-keys'
import '../number-pad/number-pad.css'

/** Respuesta con coma decimal: devuelve el valor en centésimas (3,45 → 345). */
export function DecimalPad({
  locked,
  maxWhole = 3,
  maxDecimals = 2,
  onSubmit,
}: {
  locked: boolean
  maxWhole?: number
  maxDecimals?: number
  onSubmit: (hundredths: number) => void
}) {
  const [value, setValue] = useState('')

  const add = (key: string) =>
    setValue((v) => {
      const [whole, fraction] = v.split(',')
      if (key === ',') return v.includes(',') ? v : `${v || '0'},`
      if (fraction !== undefined) return fraction.length >= maxDecimals ? v : v + key
      if (whole.length >= maxWhole || (v === '0' && key === '0')) return v
      return v === '0' ? key : v + key
    })

  return (
    <div className="number-pad">
      <output aria-label="Tu respuesta">{value || ' '}</output>
      <DigitKeys
        locked={locked}
        comma
        canErase={value !== ''}
        canSubmit={value !== '' && !value.endsWith(',')}
        onDigit={add}
        onErase={() => setValue((v) => v.slice(0, -1))}
        onSubmit={() => onSubmit(parseDecimal(value))}
      />
    </div>
  )
}
