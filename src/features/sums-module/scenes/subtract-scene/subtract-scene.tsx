import { useState } from 'react'
import { METHOD_OPTIONS } from '../../../../data/operation-names'
import type { SubtractionMethod } from '../../../../lib/account-session'
import { ColumnSteps } from '../../../column-steps/column-steps'
import './subtract-scene.css'

/** Enseña primero el método del colegio y deja ver el otro. */
export function SubtractScene() {
  const [method, setMethod] = useState<SubtractionMethod>('add-to-subtrahend')
  const other = method === 'borrow' ? 'add-to-subtrahend' : 'borrow'

  return (
    <div className="subtract-scene">
      <p className="name">{METHOD_OPTIONS.find((o) => o.value === method)!.label}</p>
      <ColumnSteps key={method} account={{ op: 'subtraction', a: 532, b: 178 }} method={method} />
      <button type="button" className="ghost" onClick={() => setMethod(other)}>
        Verlo de otra forma
      </button>
    </div>
  )
}
