import { describe, expect, it } from 'vitest'
import { toRoman } from './roman'

describe('toRoman', () => {
  it.each([
    [1, 'I'],
    [4, 'IV'],
    [9, 'IX'],
    [14, 'XIV'],
    [19, 'XIX'],
    [20, 'XX'],
    [21, 'XXI'],
    [40, 'XL'],
    [1994, 'MCMXCIV'],
  ])('escribe %i como %s', (n, text) => {
    expect(toRoman(n)).toBe(text)
  })
})
