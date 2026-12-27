import { describe, expect, it } from 'vitest'
import {
  FRACTIONS_GUIDED,
  fractionKey,
  fractionOf,
  fractionsCheck,
  fractionsExpected,
  fractionsPrompt,
  fractionsSeries,
  fractionsSolve,
  fractionWords,
  problemText,
  PROPER,
  type FractionsExercise,
} from './generate-fractions'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(fractionsSeries)
const of = <K extends FractionsExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<FractionsExercise, { kind: K }> => e.kind === kind)
const value = (key: string) => fractionOf(key).top / fractionOf(key).bottom

describe('fracciones', () => {
  it('se leen en singular y en plural', () => {
    expect(fractionWords({ top: 1, bottom: 2 })).toBe('un medio')
    expect(fractionWords({ top: 2, bottom: 3 })).toBe('dos tercios')
    expect(fractionWords({ top: 3, bottom: 5 })).toBe('tres quintos')
    expect(PROPER).toHaveLength(10)
  })
})

describe('fractionsSeries', () => {
  it('da 10 ejercicios reproducibles', () => {
    expect(fractionsSeries(9)).toEqual(fractionsSeries(9))
    for (const seed of SEEDS) expect(fractionsSeries(seed)).toHaveLength(10)
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...FRACTIONS_GUIDED.map((g) => g.exercise)]) {
      expect(fractionsCheck(e, fractionsExpected(e))).toEqual({ correct: true })
      const text = [fractionsPrompt(e), ...fractionsSolve(e), e.kind === 'problem' ? problemText(e) : '']
      expect(text.join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las cuatro opciones valen distinto y entre ellas está la buena', () => {
    for (const e of [...of('read'), ...of('words'), ...of('missing')]) {
      expect(new Set(e.options.map(value)).size).toBe(4)
      expect(e.options).toContain(fractionsExpected(e))
    }
  })

  it('al comparar nunca hay empate', () => {
    for (const e of of('compare')) {
      const values = [value(fractionKey(e.first)), value(fractionKey(e.second))]
      expect(values[0]).not.toBe(values[1])
      expect(value(String(fractionsExpected(e)))).toBe(Math.max(...values))
    }
  })

  it('las cantidades se reparten sin que sobre nada', () => {
    for (const e of [...of('of'), ...of('problem')]) {
      expect(e.total % e.fraction.bottom).toBe(0)
      expect(Number.isInteger(fractionsExpected(e))).toBe(true)
      expect(Number(fractionsExpected(e))).toBeGreaterThan(0)
      expect(Number(fractionsExpected(e))).toBeLessThan(e.total)
    }
  })

  it('cada serie pide varias partes de una cantidad una vez', () => {
    for (const seed of SEEDS) {
      expect(fractionsSeries(seed).filter((e) => e.kind === 'of' && e.fraction.top > 1)).toHaveLength(1)
    }
  })

  it('avisa si se da una sola parte o lo que se regala', () => {
    expect(fractionsCheck({ kind: 'of', fraction: { top: 3, bottom: 4 }, total: 20 }, 5).hint).toMatch(/una sola parte/)
    const left: FractionsExercise = { kind: 'problem', template: 'left', fraction: { top: 1, bottom: 4 }, total: 20 }
    expect(fractionsExpected(left)).toBe(15)
    expect(fractionsCheck(left, 5).hint).toMatch(/quedan/)
  })
})

describe('fractionWords', () => {
  it('nombra las fracciones con denominador de una cifra, décimos y centésimos', () => {
    expect(fractionWords({ top: 3, bottom: 4 })).toBe('tres cuartos')
    expect(fractionWords({ top: 1, bottom: 8 })).toBe('un octavo')
    expect(fractionWords({ top: 7, bottom: 3 })).toBe('siete tercios')
    expect(fractionWords({ top: 3, bottom: 10 })).toBe('tres décimos')
    expect(fractionWords({ top: 35, bottom: 100 })).toBe('treinta y cinco centésimos')
  })

  it('con un denominador sin nombre dice «sobre»', () => {
    expect(fractionWords({ top: 100, bottom: 35 })).toBe('cien sobre treinta y cinco')
  })
})
