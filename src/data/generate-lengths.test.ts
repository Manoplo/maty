import { describe, expect, it } from 'vitest'
import {
  convertTo,
  LENGTHS_GUIDED,
  lengthsCheck,
  lengthsExpected,
  lengthsPrompt,
  lengthsSeries,
  lengthsSolve,
  ratio,
  type LengthsExercise,
} from './generate-lengths'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(lengthsSeries)
const of = <K extends LengthsExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<LengthsExercise, { kind: K }> => e.kind === kind)

describe('conversiones', () => {
  it('cada paso de la escalera multiplica o divide por su factor', () => {
    expect(ratio('km', 'm')).toBe(1000)
    expect(ratio('m', 'cm')).toBe(100)
    expect(ratio('cm', 'mm')).toBe(10)
    expect(ratio('km', 'mm')).toBe(1_000_000)
    expect(convertTo(3, 'm', 'cm')).toBe(300)
    expect(convertTo(400, 'cm', 'm')).toBe(4)
    expect(convertTo(2, 'km', 'm')).toBe(2000)
  })
})

describe('lengthsSeries', () => {
  it('da 10 ejercicios reproducibles, sin repetir medida, unidad ni conversión', () => {
    expect(lengthsSeries(3)).toEqual(lengthsSeries(3))
    for (const seed of SEEDS) {
      const series = lengthsSeries(seed)
      expect(series).toHaveLength(10)
      const cms = series.flatMap((e) => (e.kind === 'measure' ? [e.cm] : []))
      const units = series.flatMap((e) => (e.kind === 'unit' ? [e.answer] : []))
      const downs = series.flatMap((e) => (e.kind === 'convert' && convertTo(1, e.from, e.to) > 1 ? [e.from] : []))
      expect(new Set(cms).size).toBe(2)
      expect(new Set(units).size).toBe(2)
      expect(new Set(downs).size).toBe(2)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...LENGTHS_GUIDED.map((g) => g.exercise)]) {
      expect(lengthsCheck(e, lengthsExpected(e))).toEqual({ correct: true })
      expect([lengthsPrompt(e), ...lengthsSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las respuestas numéricas son enteras, positivas y caben en el teclado', () => {
    for (const e of ALL) {
      const answer = lengthsExpected(e)
      if (typeof answer !== 'number') continue
      expect(Number.isInteger(answer)).toBe(true)
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThan(10000)
    }
  })

  it('cada serie pasa a una unidad menor dos veces y a una mayor una', () => {
    for (const seed of SEEDS) {
      const converts = lengthsSeries(seed).flatMap((e) => (e.kind === 'convert' ? [e] : []))
      expect(converts).toHaveLength(3)
      expect(converts.filter((e) => convertTo(1, e.from, e.to) > 1)).toHaveLength(2)
    }
  })

  it('al pasar a una unidad mayor la cantidad se reparte exacta', () => {
    for (const e of of('convert')) {
      if (convertTo(1, e.from, e.to) < 1) expect(e.amount % ratio(e.to, e.from)).toBe(0)
    }
  })

  it('las unidades de «¿con qué se mide?» no tienen dudas y salen las cuatro', () => {
    expect(new Set(of('unit').map((e) => e.answer))).toEqual(new Set(['km', 'm', 'cm', 'mm']))
  })

  it('comparar da los tres signos y la solución se razona en centímetros', () => {
    expect(new Set(of('compare').map(lengthsExpected))).toEqual(new Set(['<', '=', '>']))
    expect(lengthsExpected({ kind: 'compare', a: { value: 2, unit: 'm' }, b: { value: 150, unit: 'cm' } })).toBe('>')
  })

  it('los problemas dan el resultado en la unidad que se pide', () => {
    expect(lengthsExpected({ kind: 'problem', template: 'tape', a: 3, b: 85 })).toBe(215)
    expect(lengthsExpected({ kind: 'problem', template: 'walk', a: 2, b: 500 })).toBe(2500)
    expect(lengthsExpected({ kind: 'compound', m: 2, cm: 35 })).toBe(235)
  })

  it('al fallar una conversión dice si hay que multiplicar o dividir', () => {
    const up: LengthsExercise = { kind: 'convert', from: 'm', to: 'cm', amount: 4 }
    const down: LengthsExercise = { kind: 'convert', from: 'cm', to: 'm', amount: 400 }
    expect(lengthsCheck(up, 40).hint).toMatch(/multiplica/)
    expect(lengthsCheck(down, 40).hint).toMatch(/divide/)
  })
})
