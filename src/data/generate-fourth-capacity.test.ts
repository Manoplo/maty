import { describe, expect, it } from 'vitest'
import {
  CHOICES,
  choiceOptions,
  FOURTH_CAPACITY_GUIDED,
  fourthCapacityCheck,
  fourthCapacityExpected,
  fourthCapacityPrompt,
  fourthCapacitySeries,
  fourthCapacitySolve,
  MEASURES,
  type FourthCapacityExercise,
} from './generate-fourth-capacity'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthCapacityExercise['kind']>(kind: K) => ofKind(fourthCapacitySeries, kind)

describeSeries('módulo 12 de 4.º', {
  series: fourthCapacitySeries,
  expected: fourthCapacityExpected,
  check: fourthCapacityCheck,
  prompt: fourthCapacityPrompt,
  solve: fourthCapacitySolve,
  guided: FOURTH_CAPACITY_GUIDED,
  kinds: 10,
})

describe('capacidad y masa', () => {
  it('hay siete unidades de cada una, con la principal en el centro', () => {
    for (const measure of MEASURES) {
      expect(measure.units).toHaveLength(7)
      expect(measure.units[3].name).toBe(measure.base)
    }
    expect(MEASURES[0].units.map((u) => u.abbr)).toEqual(['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'])
    expect(MEASURES[1].units.map((u) => u.abbr)).toEqual(['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'])
  })

  it('cada serie mezcla cinco de capacidad y cinco de masa', () => {
    for (let seed = 1; seed < 80; seed++) {
      const series = fourthCapacitySeries(seed)
      expect(series.filter((e) => e.m === 0)).toHaveLength(5)
      expect(series.filter((e) => e.m === 1)).toHaveLength(5)
    }
  })

  it('los cambios dan resultados enteros que caben en el teclado', () => {
    for (const e of [...of('convert-down'), ...of('convert-up'), ...of('to-simple'), ...of('add-sub'), ...of('equals')]) {
      const answer = fourthCapacityExpected(e) as number
      expect(Number.isInteger(answer)).toBe(true)
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThanOrEqual(99_999)
    }
  })

  it('1 l son 1.000 ml y 1 kg son 1.000 g', () => {
    expect(fourthCapacityExpected({ kind: 'convert-down', m: 0, from: 3, to: 6, amount: 1 })).toBe(1000)
    expect(fourthCapacityExpected({ kind: 'convert-down', m: 1, from: 0, to: 3, amount: 1 })).toBe(1000)
  })

  it('la unidad adecuada está entre las opciones de cada medida', () => {
    for (const m of [0, 1]) for (const item of CHOICES[m]) expect(choiceOptions(m)).toContain(item.unit)
  })

  it('los problemas dan un resultado positivo y las opciones son cuatro distintas', () => {
    for (const e of of('problem')) expect(fourthCapacityExpected(e) as number).toBeGreaterThan(0)
    for (const e of [...of('name'), ...of('to-complex')]) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthCapacityExpected(e))).toHaveLength(1)
    }
  })
})
