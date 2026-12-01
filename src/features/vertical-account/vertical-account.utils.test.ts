import { describe, expect, it } from 'vitest'
import { writtenNumber } from './vertical-account.utils'

describe('writtenNumber', () => {
  it('lee las casillas de izquierda a derecha y marca los huecos', () => {
    expect(writtenNumber(['4', '3', '5', ''])).toBe('534')
    expect(writtenNumber(['4', '', '5', ''])).toBe('5_4')
    expect(writtenNumber(['', '3', '', ''])).toBe('3_')
  })
})
