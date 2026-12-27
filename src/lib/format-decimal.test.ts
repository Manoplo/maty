import { describe, expect, it } from 'vitest'
import { decimalWords, formatDecimal, formatShort, parseDecimal } from './format-decimal'

describe('format-decimal', () => {
  it('escribe con coma y con los decimales pedidos', () => {
    expect(formatDecimal(345)).toBe('3,45')
    expect(formatDecimal(340)).toBe('3,40')
    expect(formatDecimal(340, 1)).toBe('3,4')
    expect(formatDecimal(300, 0)).toBe('3')
    expect(formatDecimal(5)).toBe('0,05')
    expect(formatDecimal(70, 1)).toBe('0,7')
  })

  it('lee lo que se escribe, con o sin decimales', () => {
    expect(parseDecimal('3,45')).toBe(345)
    expect(parseDecimal('3,4')).toBe(340)
    expect(parseDecimal('3')).toBe(300)
    expect(parseDecimal('0,05')).toBe(5)
    expect(parseDecimal(',5')).toBe(50)
  })

  it('va y viene sin perder nada', () => {
    for (let n = 0; n < 2000; n += 7) expect(parseDecimal(formatDecimal(n))).toBe(n)
  })

  it.each([
    [345, 'tres unidades y cuarenta y cinco centésimas'],
    [340, 'tres unidades y cuatro décimas'],
    [300, 'tres unidades'],
    [100, 'una unidad'],
    [101, 'una unidad y una centésima'],
    [10, 'una décima'],
    [70, 'siete décimas'],
    [5, 'cinco centésimas'],
    [21, 'veintiuna centésimas'],
    [231, 'dos unidades y treinta y una centésimas'],
  ])('dice %i', (n, words) => {
    expect(decimalWords(n)).toBe(words)
  })
})

describe('formatShort', () => {
  it('quita los ceros que sobran', () => {
    expect([345, 340, 300, 5, 70].map(formatShort)).toEqual(['3,45', '3,4', '3', '0,05', '0,7'])
  })
})
