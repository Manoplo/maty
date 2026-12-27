import { describe, expect, it } from 'vitest'
import {
  FOURTH_SUMS_GUIDED,
  fourthSumsCheck,
  fourthSumsExpected,
  fourthSumsPrompt,
  fourthSumsSeries,
  fourthSumsSolve,
  fourthSumsStatement,
  parenResult,
  problemResult,
  toThousand,
  type FourthSumsExercise,
} from './generate-fourth-sums'
import { hasCarry } from './generate-accounts'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthSumsExercise['kind']>(kind: K) => ofKind(fourthSumsSeries, kind)

describeSeries('módulo 2 de 4.º', {
  series: (seed) => fourthSumsSeries(seed),
  expected: fourthSumsExpected,
  check: fourthSumsCheck,
  prompt: fourthSumsPrompt,
  solve: (e) => fourthSumsSolve(e, 'add-to-subtrahend'),
  guided: FOURTH_SUMS_GUIDED,
  kinds: 6,
})

describe('sumas y restas grandes', () => {
  it('las cuentas llevan, no pasan de 99.999 y las restas son positivas', () => {
    for (const e of of('column')) {
      expect(hasCarry(e)).toBe(true)
      if (e.op === 'sum') expect(e.a + e.b).toBeLessThanOrEqual(99_999)
      else expect(e.a).toBeGreaterThan(e.b)
    }
  })

  it('explica las restas con los dos métodos', () => {
    for (const e of of('column').filter((c) => c.op === 'subtraction').slice(0, 20)) {
      expect(fourthSumsSolve(e, 'borrow').length).toBeGreaterThan(0)
    }
  })

  it('cada serie trae cuatro cuentas, una prueba y dos problemas', () => {
    const series = fourthSumsSeries(5)
    expect(series.filter((e) => e.kind === 'column')).toHaveLength(4)
    expect(series.filter((e) => e.kind === 'problem')).toHaveLength(2)
    expect(series.filter((e) => e.kind === 'proof')).toHaveLength(1)
  })

  it('la prueba tiene una sola suma buena entre las opciones', () => {
    for (const e of of('proof')) {
      expect(e.options.filter(([x, y]) => x === e.a - e.b && y === e.b)).toHaveLength(1)
      expect(e.options.map(([x, y]) => x + y).filter((total) => total === e.a)).toHaveLength(1)
    }
  })

  it('las estimaciones redondean al millar y tienen cuatro opciones distintas', () => {
    expect(toThousand(38_746)).toBe(39_000)
    for (const e of of('estimate')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((n) => n === fourthSumsExpected(e))).toHaveLength(1)
      expect(fourthSumsExpected(e) as number).toBeGreaterThan(0)
    }
  })

  it('los paréntesis y los problemas no dan resultados negativos ni de seis cifras', () => {
    for (const e of of('paren')) {
      expect(parenResult(e)).toBeGreaterThan(0)
      expect(fourthSumsStatement(e)).toContain('(')
    }
    for (const e of of('problem')) {
      expect(problemResult(e)).toBeGreaterThan(0)
      expect(problemResult(e)).toBeLessThanOrEqual(99_999)
    }
  })

  it('el cálculo mental cabe en cinco cifras', () => {
    for (const e of of('mental')) {
      const result = fourthSumsExpected(e) as number
      expect(result).toBeGreaterThan(0)
      expect(result).toBeLessThanOrEqual(99_999)
    }
  })
})
