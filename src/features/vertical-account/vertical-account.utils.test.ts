import { describe, expect, it } from 'vitest'
import { accountSeries, checkAccount } from './vertical-account.utils'

describe('vertical-account', () => {
  it('añade el método sin cambiar las cuentas de la serie', () => {
    const school = accountSeries('subtraction', 3, 'add-to-subtrahend', 11)
    const borrow = accountSeries('subtraction', 3, 'borrow', 11)
    expect(borrow.map(({ a, b }) => [a, b])).toEqual(school.map(({ a, b }) => [a, b]))
    expect(borrow.every((e) => e.method === 'borrow')).toBe(true)
  })

  it('señala las columnas por su nombre', () => {
    expect(checkAccount({ op: 'sum', a: 478, b: 56 }, ['4', '2', '4', ''])).toEqual({
      correct: false,
      hint: 'Casi. Revisa las decenas y las centenas.',
    })
    expect(checkAccount({ op: 'sum', a: 478, b: 56 }, ['4', '3', '5', ''])).toEqual({ correct: true })
  })
})
