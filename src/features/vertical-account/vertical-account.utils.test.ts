import { describe, expect, it } from 'vitest'
import { checkAccount, writtenNumber } from './vertical-account.utils'

describe('checkAccount', () => {
  it('señala las columnas por su nombre', () => {
    expect(checkAccount({ op: 'sum', a: 478, b: 56 }, ['4', '2', '4', ''])).toEqual({
      correct: false,
      hint: 'Casi. Revisa las decenas y las centenas.',
    })
    expect(checkAccount({ op: 'sum', a: 478, b: 56 }, ['4', '3', '5', ''])).toEqual({ correct: true })
  })
})

describe('writtenNumber', () => {
  it('lee las casillas de izquierda a derecha y marca los huecos', () => {
    expect(writtenNumber(['4', '3', '5', ''])).toBe('534')
    expect(writtenNumber(['4', '', '5', ''])).toBe('5_4')
    expect(writtenNumber(['', '3', '', ''])).toBe('3_')
  })
})
