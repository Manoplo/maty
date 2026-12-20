import { describe, expect, it } from 'vitest'
import { hasCarry } from './generate-accounts'
import {
  FIRST_COLUMNS_GUIDED,
  firstColumnsCheck,
  firstColumnsExpected,
  firstColumnsPrompt,
  firstColumnsSeries,
  firstColumnsSolve,
  problemText,
  type FirstColumnsExercise,
} from './generate-first-columns'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstColumnsSeries)
const of = <K extends FirstColumnsExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstColumnsExercise, { kind: K }> => e.kind === kind)

describe('firstColumnsSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstColumnsSeries(42)).toEqual(firstColumnsSeries(42))
    expect(firstColumnsSeries(42)).not.toEqual(firstColumnsSeries(43))
  })

  it('tiene 10 ejercicios con cuatro cuentas y un problema de cada operación', () => {
    for (const seed of SEEDS) {
      const series = firstColumnsSeries(seed)
      expect(series).toHaveLength(10)
      expect(series.filter((e) => e.kind === 'column')).toHaveLength(4)
      expect(series.flatMap((e) => (e.kind === 'problem' ? [e.op] : [])).sort()).toEqual(['subtraction', 'sum'])
    }
  })

  it('las cuentas no pasan del 99 y las restas no dan negativo', () => {
    for (const e of of('column')) {
      expect(e.a).toBeLessThanOrEqual(99)
      expect(e.a + (e.op === 'sum' ? e.b : 0)).toBeLessThanOrEqual(99)
      if (e.op === 'subtraction') expect(e.a).toBeGreaterThan(e.b)
    }
  })

  it('en cada serie hay una suma y una resta con llevada y otra de cada sin ella', () => {
    for (const seed of SEEDS) {
      const columns = firstColumnsSeries(seed).flatMap((e) => (e.kind === 'column' ? [e] : []))
      const marks = columns.map((e) => `${e.op}-${hasCarry({ op: e.op, a: e.a, b: e.b })}`).sort()
      expect(marks).toEqual(['subtraction-false', 'subtraction-true', 'sum-false', 'sum-true'])
    }
  })

  it('las respuestas están entre 0 y 99', () => {
    for (const e of all) {
      if (e.kind === 'column') continue
      const answer = firstColumnsExpected(e)
      expect(Number.isInteger(answer) && answer >= 0 && answer <= 99, JSON.stringify(e)).toBe(true)
    }
  })

  it('solo una opción da el mismo total que la suma pedida', () => {
    for (const e of of('swap')) {
      expect(e.options.filter(([x, y]) => x + y === e.a + e.b)).toHaveLength(1)
      expect(new Set(e.options.map(String)).size).toBe(3)
    }
  })

  it('completa hasta la siguiente decena, sin decenas enteras', () => {
    for (const e of of('complete')) {
      expect(e.n % 10).not.toBe(0)
      expect(e.n + firstColumnsExpected(e)).toBe(Math.ceil(e.n / 10) * 10)
    }
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstColumnsPrompt(e)).toBeTruthy()
      for (const method of ['add-to-subtrahend', 'borrow'] as const)
        expect(firstColumnsSolve(e, method).join(' ')).not.toContain('undefined')
      if (e.kind !== 'column') expect(firstColumnsCheck(e, firstColumnsExpected(e))).toEqual({ correct: true })
      if (e.kind === 'problem') expect(problemText(e)).not.toContain('undefined')
    }
  })

  it('corrige las cuentas en vertical', () => {
    expect(firstColumnsCheck({ kind: 'column', op: 'sum', a: 24, b: 13 }, ['7', '3']).correct).toBe(true)
    expect(firstColumnsCheck({ kind: 'column', op: 'sum', a: 24, b: 13 }, ['8', '3']).correct).toBe(false)
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_COLUMNS_GUIDED.map((g) => g.exercise.kind)).toEqual(['column', 'column'])
  })
})
