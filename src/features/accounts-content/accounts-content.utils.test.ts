import { describe, expect, it } from 'vitest'
import { accountSeries } from './accounts-content.utils'

describe('accountSeries', () => {
  it('añade el método sin cambiar las cuentas de la serie', () => {
    const school = accountSeries('subtraction', 3, 'add-to-subtrahend', 11)
    const borrow = accountSeries('subtraction', 3, 'borrow', 11)
    expect(borrow.map(({ a, b }) => [a, b])).toEqual(school.map(({ a, b }) => [a, b]))
    expect(borrow.every((e) => e.method === 'borrow')).toBe(true)
  })
})
