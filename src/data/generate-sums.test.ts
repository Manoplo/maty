import { describe, expect, it } from 'vitest'
import { resultDigits } from './generate-accounts'
import {
  estimateOf,
  PROBLEMS,
  SUMS_GUIDED,
  sumsCheck,
  sumsExpected,
  sumsPrompt,
  sumsSeries,
  sumsSolve,
  type SumsExercise,
} from './generate-sums'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(sumsSeries)
const of = <K extends SumsExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<SumsExercise, { kind: K }> => e.kind === kind)
const solution = (e: SumsExercise) => (e.kind === 'column' ? resultDigits(e) : sumsExpected(e))

describe('sumsSeries', () => {
  it('da 10 ejercicios, reproducibles, con la mezcla prevista', () => {
    expect(sumsSeries(3)).toEqual(sumsSeries(3))
    for (const seed of SEEDS) {
      expect(
        sumsSeries(seed)
          .map((e) => e.kind)
          .sort(),
      ).toEqual(['column', 'column', 'column', 'column', 'estimate', 'mental', 'mental', 'problem', 'problem', 'proof'])
    }
  })

  it('acepta su solución, la explica y nunca pasa de cuatro cifras', () => {
    for (const e of [...ALL, ...SUMS_GUIDED.map((g) => g.exercise)]) {
      expect(sumsCheck(e, solution(e))).toEqual({ correct: true })
      expect(sumsPrompt(e)).not.toMatch(/undefined|NaN/)
      for (const method of ['add-to-subtrahend', 'borrow'] as const) {
        expect(sumsSolve(e, method).join(' ')).not.toMatch(/undefined|NaN|-\d/)
      }
      if (e.kind !== 'column' && e.kind !== 'proof') {
        expect(sumsExpected(e)).toBeGreaterThan(0)
        expect(sumsExpected(e)).toBeLessThanOrEqual(9999)
        expect(Number.isInteger(sumsExpected(e))).toBe(true)
      }
    }
  })

  it('la prueba de la resta tiene una sola suma correcta', () => {
    for (const e of of('proof')) {
      expect(e.options.filter(([x, y]) => x + y === e.a)).toHaveLength(1)
      expect(sumsCheck(e, (sumsExpected(e) + 1) % 3).correct).toBe(false)
    }
  })

  it('la estimación ofrece cuatro centenas distintas con la buena dentro', () => {
    for (const e of of('estimate')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(estimateOf(e))
      expect(e.options.every((n) => n > 0 && n % 100 === 0)).toBe(true)
    }
  })

  it('cada problema usa una plantilla de su operación', () => {
    for (const seed of SEEDS) {
      const ops = sumsSeries(seed).flatMap((e) => (e.kind === 'problem' ? [PROBLEMS[e.template].op] : []))
      expect(ops.sort()).toEqual(['subtraction', 'sum'])
    }
  })

  it('avisa si en un problema se usa la otra operación', () => {
    const problem: SumsExercise = { kind: 'problem', template: 0, a: 300, b: 120 }
    expect(sumsCheck(problem, 180).hint).toMatch(/Sumar o restar/)
    expect(sumsCheck(problem, 421).hint).toBe('Casi. Revisa la cuenta.')
  })
})
