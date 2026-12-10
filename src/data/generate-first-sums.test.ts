import { describe, expect, it } from 'vitest'
import {
  FIRST_SUMS_GUIDED,
  firstSumsCheck,
  firstSumsExpected,
  firstSumsPrompt,
  firstSumsSeries,
  firstSumsSolve,
  problemText,
  type FirstSumsExercise,
} from './generate-first-sums'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstSumsSeries)
const of = <K extends FirstSumsExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstSumsExercise, { kind: K }> => e.kind === kind)

describe('firstSumsSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstSumsSeries(42)).toEqual(firstSumsSeries(42))
    expect(firstSumsSeries(42)).not.toEqual(firstSumsSeries(43))
  })

  it('tiene 10 ejercicios distintos con un problema de cada operación', () => {
    for (const seed of SEEDS) {
      const series = firstSumsSeries(seed)
      expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
      const problems = series.flatMap((e) => (e.kind === 'problem' ? [e.op] : []))
      expect(problems.sort()).toEqual(['+', '−'])
    }
  })

  it('las respuestas están entre 0 y 9', () => {
    for (const e of all) {
      const answer = firstSumsExpected(e)
      expect(Number.isInteger(answer) && answer >= 0 && answer <= 9, JSON.stringify(e)).toBe(true)
      if ('a' in e) expect(Math.min(e.a, e.b) >= 1 && Math.max(e.a, e.b) <= 9, JSON.stringify(e)).toBe(true)
    }
  })

  it('solo una opción da el mismo total que la suma pedida', () => {
    for (const e of of('swap')) {
      expect(e.options.filter(([x, y]) => x + y === e.a + e.b)).toHaveLength(1)
      expect(new Set(e.options.map(String)).size).toBe(3)
      expect(e.options.flat().every((n) => n >= 0 && n <= 9)).toBe(true)
    }
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstSumsCheck(e, firstSumsExpected(e))).toEqual({ correct: true })
      expect(`${firstSumsPrompt(e)} ${firstSumsSolve(e).join(' ')}`).not.toContain('undefined')
    }
  })

  it('usa el singular cuando solo hay uno', () => {
    expect(problemText({ kind: 'problem', op: '+', thing: 'fish', a: 1, b: 2 })).toContain('1 pez.')
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_SUMS_GUIDED.map((g) => firstSumsExpected(g.exercise))).toEqual([5, 4])
  })
})
