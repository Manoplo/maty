import { describe, expect, it } from 'vitest'
import {
  FIRST_MEASURES_GUIDED,
  OBJECTS,
  compareText,
  firstMeasuresCheck,
  firstMeasuresExpected,
  firstMeasuresPrompt,
  firstMeasuresSeries,
  firstMeasuresSolve,
  type FirstMeasuresExercise,
} from './generate-first-measures'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstMeasuresSeries)
const of = <K extends FirstMeasuresExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstMeasuresExercise, { kind: K }> => e.kind === kind)

describe('firstMeasuresSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstMeasuresSeries(42)).toEqual(firstMeasuresSeries(42))
    expect(firstMeasuresSeries(42)).not.toEqual(firstMeasuresSeries(43))
  })

  it('tiene un ejercicio de cada tipo', () => {
    for (const seed of SEEDS) expect(new Set(firstMeasuresSeries(seed).map((e) => e.kind)).size).toBe(10)
  })

  it('las cintas, los anchos y los vasos son distintos, para que haya un solo ganador', () => {
    for (const e of of('long')) expect(new Set(e.lengths).size).toBe(3)
    for (const e of of('wide')) expect(new Set(e.widths).size).toBe(3)
    for (const e of of('fill')) expect(new Set(e.levels).size).toBe(3)
    for (const e of of('size')) expect([...e.sizes].sort()).toEqual([1, 2, 3])
  })

  it('solo un cuadrado está partido por la mitad', () => {
    for (const e of of('half')) {
      expect(e.cuts.filter((cut) => cut === 50)).toHaveLength(1)
      expect(e.cuts).toHaveLength(3)
      expect(new Set(e.cuts).size).toBe(3)
    }
  })

  it('las medidas caben en una cifra y en la regla de diez cubos', () => {
    for (const e of [...of('measure'), ...of('pour')]) expect(e.n >= 2 && e.n <= 9).toBe(true)
    for (const e of of('compare')) expect(e.a).not.toBe(e.b)
  })

  it('compara cosas que se distinguen bien por su peso', () => {
    for (const e of of('weight')) expect(Math.abs(e.items[0] - e.items[1])).toBeGreaterThanOrEqual(2)
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstMeasuresCheck(e, firstMeasuresExpected(e))).toEqual({ correct: true })
      expect(`${firstMeasuresPrompt(e)} ${firstMeasuresSolve(e).join(' ')}`).not.toContain('undefined')
      if (e.kind === 'compare') expect(compareText(e)).not.toContain('undefined')
    }
  })

  it('señala el más largo, el más corto y el que pesa más o menos', () => {
    expect(firstMeasuresExpected({ kind: 'long', want: 'larga', lengths: [3, 8, 5] })).toBe(1)
    expect(firstMeasuresExpected({ kind: 'long', want: 'corta', lengths: [3, 8, 5] })).toBe(0)
    expect(firstMeasuresExpected({ kind: 'weight', want: 'más', items: [3, 0] })).toBe(0)
    expect(firstMeasuresExpected({ kind: 'weight', want: 'menos', items: [3, 0] })).toBe(1)
    expect(OBJECTS[3]).toBe('La sandía')
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_MEASURES_GUIDED.map((g) => firstMeasuresExpected(g.exercise))).toEqual([1, 5])
  })
})
