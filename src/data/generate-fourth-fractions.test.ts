import { describe, expect, it } from 'vitest'
import { fractionKey } from './generate-fractions'
import {
  FOURTH_FRACTIONS_GUIDED,
  fourthFractionsCheck,
  fourthFractionsExpected,
  fourthFractionsPrompt,
  fourthFractionsSeries,
  fourthFractionsSolve,
  mixedOf,
  type FourthFractionsExercise,
} from './generate-fourth-fractions'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthFractionsExercise['kind']>(kind: K) => ofKind(fourthFractionsSeries, kind)

describeSeries('módulo 6 de 4.º', {
  series: fourthFractionsSeries,
  expected: fourthFractionsExpected,
  check: fourthFractionsCheck,
  prompt: fourthFractionsPrompt,
  solve: fourthFractionsSolve,
  guided: FOURTH_FRACTIONS_GUIDED,
  kinds: 9,
})

describe('fracciones', () => {
  it('los denominadores son de una cifra y los numeradores de dos como mucho', () => {
    for (const e of of('read')) expect(e.fraction.bottom).toBeLessThanOrEqual(9)
    for (const e of of('mixed')) {
      expect(e.fraction.bottom).toBeLessThanOrEqual(9)
      expect(e.fraction.top).toBeLessThan(100)
    }
  })

  it('las opciones tienen la buena una sola vez y valores distintos', () => {
    for (const e of [...of('read'), ...of('words'), ...of('mixed')]) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthFractionsExpected(e))).toHaveLength(1)
    }
  })

  it('las fracciones de «leer» valen distinto entre sí', () => {
    for (const e of of('read')) {
      const values = e.options.map((o) => {
        const [top, bottom] = o.split('/').map(Number)
        return top / bottom
      })
      expect(new Set(values).size).toBe(4)
    }
  })

  it('el número mixto deja siempre un resto y vuelve a la fracción', () => {
    for (const e of of('mixed')) {
      const { whole, rest } = mixedOf(e.fraction)
      expect(rest.top).toBeGreaterThan(0)
      expect(whole * e.fraction.bottom + rest.top).toBe(e.fraction.top)
    }
  })

  it('compara fracciones distintas y la mayor es única', () => {
    for (const e of of('compare')) {
      expect(fractionKey(e.first)).not.toBe(fractionKey(e.second))
      expect(e.first.top / e.first.bottom).not.toBe(e.second.top / e.second.bottom)
    }
  })

  it('«propia o impropia» nunca pregunta por la unidad exacta', () => {
    for (const e of of('proper')) expect(e.fraction.top).not.toBe(e.fraction.bottom)
  })

  it('la fracción de una cantidad es exacta', () => {
    for (const e of of('of')) expect(e.total % e.fraction.bottom).toBe(0)
  })
})
