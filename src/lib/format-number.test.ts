import { describe, expect, it } from 'vitest'
import { digitsOf, formatNumber, numberToWords, partsOf } from './format-number'

describe('format-number', () => {
  it('pone punto de millar', () => {
    expect([7, 999, 1000, 3045, 9999].map(formatNumber)).toEqual(['7', '999', '1.000', '3.045', '9.999'])
  })

  it('separa cifras y sumandos', () => {
    expect(digitsOf(45)).toEqual([0, 0, 4, 5])
    expect(partsOf(3045)).toEqual([3000, 40, 5])
    expect(digitsOf(45045, 5)).toEqual([4, 5, 0, 4, 5])
    expect(partsOf(45045, 5)).toEqual([40000, 5000, 40, 5])
  })

  it.each([
    [0, 'cero'],
    [16, 'dieciséis'],
    [22, 'veintidós'],
    [31, 'treinta y uno'],
    [40, 'cuarenta'],
    [100, 'cien'],
    [101, 'ciento uno'],
    [500, 'quinientos'],
    [777, 'setecientos setenta y siete'],
    [1000, 'mil'],
    [1001, 'mil uno'],
    [2100, 'dos mil cien'],
    [3425, 'tres mil cuatrocientos veinticinco'],
    [9999, 'nueve mil novecientos noventa y nueve'],
    [10000, 'diez mil'],
    [21000, 'veintiún mil'],
    [31001, 'treinta y un mil uno'],
    [45678, 'cuarenta y cinco mil seiscientos setenta y ocho'],
    [100000, 'cien mil'],
    [99999, 'noventa y nueve mil novecientos noventa y nueve'],
  ])('lee %i', (n, words) => {
    expect(numberToWords(n)).toBe(words)
  })
})
