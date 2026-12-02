import { describe, expect, it } from 'vitest'
import {
  CAPACITY_GUIDED,
  capacityCheck,
  capacityExpected,
  capacityPrompt,
  capacitySeries,
  capacitySolve,
  convertTo,
  type CapacityExercise,
} from './generate-capacity'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(capacitySeries)
const of = <K extends CapacityExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<CapacityExercise, { kind: K }> => e.kind === kind)

describe('conversiones', () => {
  it('litros y kilogramos son 1.000 de la unidad pequeña', () => {
    expect(convertTo(3, 'l', 'ml')).toBe(3000)
    expect(convertTo(2000, 'g', 'kg')).toBe(2)
    expect(convertTo(5, 'kg', 'g')).toBe(5000)
  })
})

describe('capacitySeries', () => {
  it('da 10 ejercicios reproducibles, sin repetir nivel, unidad ni conversión', () => {
    expect(capacitySeries(3)).toEqual(capacitySeries(3))
    for (const seed of SEEDS) {
      const series = capacitySeries(seed)
      expect(series).toHaveLength(10)
      const levels = series.flatMap((e) => (e.kind === 'jug' ? [e.ml] : []))
      const units = series.flatMap((e) => (e.kind === 'unit' ? [e.answer] : []))
      const downs = series.flatMap((e) => (e.kind === 'convert' && (e.from === 'l' || e.from === 'kg') ? [e.from] : []))
      expect(new Set(levels).size).toBe(2)
      expect(new Set(units).size).toBe(2)
      expect(new Set(downs).size).toBe(2)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...CAPACITY_GUIDED.map((g) => g.exercise)]) {
      expect(capacityCheck(e, capacityExpected(e))).toEqual({ correct: true })
      expect([capacityPrompt(e), ...capacitySolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las respuestas numéricas son enteras, positivas y caben en el teclado', () => {
    for (const e of ALL) {
      const answer = capacityExpected(e)
      if (typeof answer !== 'number') continue
      expect(Number.isInteger(answer)).toBe(true)
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThan(10000)
    }
  })

  it('las jarras no dan el nivel que ya está escrito', () => {
    for (const e of of('jug')) {
      expect([0, 500, 1000]).not.toContain(e.ml)
      expect(e.ml % 100).toBe(0)
    }
  })

  it('al pasar a una unidad mayor la cantidad es exacta', () => {
    for (const e of of('convert')) {
      if (e.from === 'ml' || e.from === 'g') expect(e.amount % 1000).toBe(0)
    }
  })

  it('salen las cuatro unidades y los tres signos', () => {
    expect(new Set(of('unit').map((e) => e.answer))).toEqual(new Set(['ml', 'l', 'g', 'kg']))
    expect(new Set(of('compare').map(capacityExpected))).toEqual(new Set(['<', '=', '>']))
  })

  it('los problemas y los compuestos dan el resultado en la unidad pequeña', () => {
    expect(capacityExpected({ kind: 'problem', template: 'jug', a: 2, b: 750 })).toBe(1250)
    expect(capacityExpected({ kind: 'problem', template: 'bag', a: 2, b: 350 })).toBe(2350)
    expect(capacityExpected({ kind: 'compound', pair: 'weight', big: 3, small: 250 })).toBe(3250)
  })

  it('al fallar una conversión dice si hay que multiplicar o dividir', () => {
    expect(capacityCheck({ kind: 'convert', from: 'l', to: 'ml', amount: 3 }, 3).hint).toMatch(/multiplica/)
    expect(capacityCheck({ kind: 'convert', from: 'g', to: 'kg', amount: 3000 }, 3000).hint).toMatch(/divide/)
  })
})
