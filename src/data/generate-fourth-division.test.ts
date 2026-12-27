import { describe, expect, it } from 'vitest'
import { divisionSteps } from './divide'
import {
  FOURTH_DIVISION_GUIDED,
  fourthDivisionCheck,
  fourthDivisionExpected,
  fourthDivisionPrompt,
  fourthDivisionSeries,
  fourthDivisionSolve,
  PROBLEMS,
  type FourthDivisionExercise,
} from './generate-fourth-division'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthDivisionExercise['kind']>(kind: K) => ofKind(fourthDivisionSeries, kind)

describeSeries('módulo 5 de 4.º', {
  series: fourthDivisionSeries,
  expected: fourthDivisionExpected,
  check: fourthDivisionCheck,
  prompt: fourthDivisionPrompt,
  solve: fourthDivisionSolve,
  guided: FOURTH_DIVISION_GUIDED,
  kinds: 7,
})

describe('división', () => {
  it('cada serie trae cuatro divisiones en caja, al menos dos entre dos cifras', () => {
    for (let seed = 1; seed < 60; seed++) {
      const boxes = fourthDivisionSeries(seed).filter((e) => e.kind === 'box')
      expect(boxes).toHaveLength(4)
      expect(boxes.filter((b) => b.b > 9).length).toBeGreaterThanOrEqual(2)
    }
  })

  it('el divisor nunca es cero y el dividendo cabe en cuatro cifras', () => {
    for (const e of of('box')) {
      expect(e.b).toBeGreaterThanOrEqual(2)
      expect(e.a).toBeGreaterThanOrEqual(e.b)
      expect(e.a).toBeLessThanOrEqual(9999)
      expect(fourthDivisionCheck(e, fourthDivisionExpected(e)).correct).toBe(true)
    }
  })

  it('un resto demasiado grande se señala', () => {
    const e = { kind: 'box', a: 4368, b: 12 } as const
    const verdict = fourthDivisionCheck(e, { quotient: '364', remainder: '15' })
    expect(verdict.correct).toBe(false)
    expect(verdict.hint).toContain('menor que 12')
  })

  it('los cocientes con cero explican un paso por cifra', () => {
    const steps = divisionSteps({ op: 'division', a: 4035, b: 5 })
    expect(steps.map((s) => s.digit)).toEqual([8, 0, 7])
  })

  it('hay una sola división exacta entre las tres y la prueba tiene una sola buena', () => {
    for (const e of of('exact')) {
      expect(e.options.filter(([a, b]) => a % b === 0)).toHaveLength(1)
      const [a, b] = e.options[e.answer]
      expect(a % b).toBe(0)
    }
    for (const e of of('proof')) {
      const [q, r] = [Math.floor(e.a / e.b), e.a % e.b]
      expect(e.options[e.answer]).toBe(`${e.b} × ${q} + ${r}`)
      expect(new Set(e.options).size).toBe(3)
    }
  })

  it('dividir entre 10, 100 o 1.000 es exacto y no deja ceros al final', () => {
    for (const e of of('by-tens')) {
      expect(e.n % e.by).toBe(0)
      expect((e.n / e.by) % 10).not.toBe(0)
    }
  })

  it('los problemas de reparto son exactos y los de resto dejan algo', () => {
    for (const e of of('problem')) {
      if (PROBLEMS[e.template].ask === 'each') expect(e.a % e.b).toBe(0)
      else expect(e.a % e.b).toBeGreaterThan(0)
    }
  })
})
