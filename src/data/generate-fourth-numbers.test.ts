import { describe, expect, it } from 'vitest'
import {
  FOURTH_NUMBERS_GUIDED,
  fourthNumbersCheck,
  fourthNumbersExpected,
  fourthNumbersPrompt,
  fourthNumbersSeries,
  fourthNumbersSolve,
  ORDINALS_30,
  type FourthNumbersExercise,
} from './generate-fourth-numbers'
import { describeSeries, ofKind } from './series-contract'

type K<T extends FourthNumbersExercise['kind']> = T
const of = <T extends FourthNumbersExercise['kind']>(kind: K<T>) => ofKind(fourthNumbersSeries, kind)

describeSeries('módulo 1 de 4.º', {
  series: fourthNumbersSeries,
  expected: fourthNumbersExpected,
  check: fourthNumbersCheck,
  prompt: fourthNumbersPrompt,
  solve: fourthNumbersSolve,
  guided: FOURTH_NUMBERS_GUIDED,
  kinds: 9,
})

describe('números de cinco cifras', () => {
  it('los números de cinco cifras tienen exactamente cinco', () => {
    for (const e of [...of('build'), ...of('read'), ...of('decompose'), ...of('digit-value')]) {
      expect(String(e.n)).toHaveLength(5)
    }
  })

  it('el anterior y el posterior siguen teniendo cinco cifras', () => {
    for (const e of of('neighbor')) expect(String(e.n + e.offset)).toHaveLength(5)
  })

  it('ordenar usa cuatro números distintos', () => {
    for (const e of of('order')) expect(new Set(e.numbers).size).toBe(4)
  })

  it('redondear nunca pasa de 99.999 ni parte de un número ya redondo', () => {
    for (const e of of('round')) {
      expect(e.n % e.to).not.toBe(0)
      expect(fourthNumbersExpected(e) as number).toBeLessThanOrEqual(99_999)
    }
  })

  it('el ordinal correcto está una sola vez entre las opciones', () => {
    for (const e of of('ordinal')) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === ORDINALS_30[e.position - 1])).toHaveLength(1)
    }
    expect(ORDINALS_30).toHaveLength(30)
  })

  it('el valor de una cifra depende de su posición', () => {
    expect(fourthNumbersExpected({ kind: 'digit-value', n: 41_352, digit: 4 })).toBe(40_000)
    expect(fourthNumbersExpected({ kind: 'digit-value', n: 41_352, digit: 2 })).toBe(2)
  })
})
