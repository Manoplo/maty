// Comprobaciones comunes a los generadores de ejercicios de los módulos (solo para tests).
import { describe, expect, it } from 'vitest'

export const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)

interface Contract<E> {
  series: (seed: number) => E[]
  expected: (exercise: E) => unknown
  check: (exercise: E, answer: never) => { correct: boolean; hint?: string }
  prompt: (exercise: E) => string
  solve: (exercise: E) => string[]
  guided: { exercise: E; hint: string }[]
  /** Cuántos tipos distintos tiene que haber, como mínimo, en cada serie. */
  kinds?: number
  /** Una respuesta equivocada para el ejercicio, si se puede construir. */
  wrong?: (exercise: E) => unknown
}

/** Lo que cumple todo módulo: series de 10 distintas y reproducibles, corrección y explicaciones. */
export function describeSeries<E extends { kind: string }>(name: string, c: Contract<E>) {
  const check = c.check as (exercise: E, answer: unknown) => { correct: boolean; hint?: string }
  describe(`${name}: contrato de la serie`, () => {
    it('repite la misma serie con la misma semilla', () => {
      expect(c.series(42)).toEqual(c.series(42))
      expect(c.series(42)).not.toEqual(c.series(43))
    })

    it('tiene 10 ejercicios distintos y variados', () => {
      for (const seed of SEEDS) {
        const series = c.series(seed)
        expect(series).toHaveLength(10)
        expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
        expect(new Set(series.map((e) => e.kind)).size).toBeGreaterThanOrEqual(c.kinds ?? 6)
      }
    })

    it('acepta la respuesta esperada, rechaza una equivocada y lo explica todo', () => {
      for (const seed of SEEDS) {
        for (const e of c.series(seed)) {
          expect(check(e, c.expected(e)), JSON.stringify(e)).toEqual({ correct: true })
          const text = `${c.prompt(e)} ${c.solve(e).join(' ')}`
          expect(text, JSON.stringify(e)).not.toMatch(/undefined|NaN|\[object/)
          expect(c.solve(e).length).toBeGreaterThan(0)
          if (c.wrong) {
            const verdict = check(e, c.wrong(e))
            expect(verdict.correct, JSON.stringify(e)).toBe(false)
            expect(verdict.hint, JSON.stringify(e)).toBeTruthy()
          }
        }
      }
    })

    it('resuelve bien los ejercicios guiados', () => {
      expect(c.guided).toHaveLength(2)
      for (const g of c.guided) {
        expect(check(g.exercise, c.expected(g.exercise))).toEqual({ correct: true })
        expect(g.hint.length).toBeGreaterThan(10)
      }
    })
  })
}

/** Los ejercicios de un tipo en muchas series. */
export function ofKind<E extends { kind: string }, K extends E['kind']>(
  series: (seed: number) => E[],
  kind: K,
): Extract<E, { kind: K }>[] {
  return SEEDS.flatMap(series).filter((e): e is Extract<E, { kind: K }> => e.kind === kind)
}
