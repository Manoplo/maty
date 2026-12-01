import { describe, expect, it } from 'vitest'
import { checkDivision } from './box-division.utils'

const account = { op: 'division', a: 47, b: 5 } as const

describe('checkDivision', () => {
  it('da por buena la división completa', () => {
    expect(checkDivision(account, { quotient: '9', remainder: '2' })).toEqual({ correct: true })
  })

  it('avisa de un resto que no puede ser', () => {
    expect(checkDivision(account, { quotient: '8', remainder: '7' }).hint).toBe('El resto tiene que ser menor que 5.')
  })

  it('señala la parte mal', () => {
    expect(checkDivision(account, { quotient: '9', remainder: '3' }).hint).toBe('Casi. Revisa el resto.')
    expect(checkDivision(account, { quotient: '7', remainder: '3' }).hint).toBe('Casi. Revisa el cociente y el resto.')
  })
})
