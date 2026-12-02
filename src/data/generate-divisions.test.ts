import { describe, expect, it } from 'vitest'
import { solveDivision } from './divide'
import {
  DIVISIONS_GUIDED,
  divisionsCheck,
  divisionsExpected,
  divisionsPrompt,
  divisionsSeries,
  divisionsSolve,
  type DivisionsExercise,
} from './generate-divisions'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(divisionsSeries)
const solution = (e: DivisionsExercise) => {
  if (e.kind !== 'box') return divisionsExpected(e)
  const { quotient, remainder } = solveDivision({ op: 'division', ...e })
  return { quotient: String(quotient), remainder: String(remainder) }
}

describe('divisionsSeries', () => {
  it('da 10 ejercicios reproducibles, con dos divisiones exactas y tres con resto', () => {
    expect(divisionsSeries(3)).toEqual(divisionsSeries(3))
    for (const seed of SEEDS) {
      const series = divisionsSeries(seed)
      const boxes = series.flatMap((e) => (e.kind === 'box' ? [e] : []))
      expect(series).toHaveLength(10)
      expect(boxes).toHaveLength(5)
      expect(boxes.filter((e) => e.a % e.b === 0)).toHaveLength(2)
    }
  })

  it('divide siempre entre una cifra números de dos o tres cifras', () => {
    for (const e of ALL) {
      if (e.kind !== 'box') continue
      expect(e.b).toBeGreaterThanOrEqual(2)
      expect(e.b).toBeLessThanOrEqual(9)
      expect(e.a).toBeGreaterThanOrEqual(10)
      expect(e.a).toBeLessThanOrEqual(999)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...DIVISIONS_GUIDED.map((g) => g.exercise)]) {
      expect(divisionsCheck(e, solution(e))).toEqual({ correct: true })
      expect([divisionsPrompt(e), ...divisionsSolve(e)].join(' ')).not.toMatch(/undefined|NaN|\d\.\d/)
    }
  })

  it('en las elecciones solo hay una respuesta buena', () => {
    for (const e of ALL) {
      if (e.kind === 'which-exact') expect(e.options.filter(([a, b]) => a % b === 0)).toHaveLength(1)
      if (e.kind === 'proof') expect(new Set(e.options).size).toBe(3)
      if (e.kind === 'dividend') expect(e.remainder).toBeLessThan(e.b)
    }
  })

  it('el problema pide el cociente o el resto', () => {
    expect(divisionsCheck({ kind: 'problem', template: 0, a: 38, b: 5 }, 7).correct).toBe(true)
    expect(divisionsCheck({ kind: 'problem', template: 1, a: 38, b: 5 }, 3).correct).toBe(true)
  })
})
