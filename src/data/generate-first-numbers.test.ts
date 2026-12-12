import { describe, expect, it } from 'vitest'
import {
  FIRST_NUMBERS_GUIDED,
  firstNumbersCheck,
  firstNumbersExpected,
  firstNumbersPrompt,
  firstNumbersSeries,
  firstNumbersSolve,
  type FirstNumbersExercise,
} from './generate-first-numbers'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstNumbersSeries)
const of = <K extends FirstNumbersExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstNumbersExercise, { kind: K }> => e.kind === kind)
const digit = (n: number) => Number.isInteger(n) && n >= 0 && n <= 9

describe('firstNumbersSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstNumbersSeries(42)).toEqual(firstNumbersSeries(42))
    expect(firstNumbersSeries(42)).not.toEqual(firstNumbersSeries(43))
  })

  it('tiene 10 ejercicios distintos con todos los tipos', () => {
    for (const seed of SEEDS) {
      const series = firstNumbersSeries(seed)
      expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
      expect(new Set(series.map((e) => e.kind)).size).toBe(8)
    }
  })

  it('no pasa del 9, salvo los puestos, que llegan a décimo', () => {
    for (const e of all) {
      if (e.kind === 'ordinal') {
        expect(e.position).toBeGreaterThanOrEqual(1)
        expect(e.position).toBeLessThanOrEqual(e.length)
        expect(e.length).toBeLessThanOrEqual(10)
        continue
      }
      const answer = firstNumbersExpected(e)
      if (typeof answer === 'number') expect(digit(answer), JSON.stringify(e)).toBe(true)
      if ('n' in e) expect(digit(e.n)).toBe(true)
    }
  })

  it('ofrece grupos y números sin repetir, con la respuesta entre ellos', () => {
    for (const e of of('group')) {
      expect(new Set(e.options).size).toBe(3)
      expect(e.options).toContain(e.n)
    }
    for (const e of of('extreme')) expect(new Set(e.options).size).toBe(3)
  })

  it('no entrega ya ordenado lo que hay que ordenar', () => {
    for (const e of of('order')) expect(e.numbers).not.toEqual(firstNumbersExpected(e))
  })

  it('a veces hay los mismos en los dos lados', () => {
    expect(of('more').some((e) => e.left === e.right)).toBe(true)
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstNumbersCheck(e, firstNumbersExpected(e))).toEqual({ correct: true })
      expect(`${firstNumbersPrompt(e)} ${firstNumbersSolve(e).join(' ')}`).not.toContain('undefined')
    }
  })

  it('concuerda el puesto con lo que se cuenta', () => {
    const queue = { kind: 'ordinal', position: 3, length: 8 } as const
    expect(firstNumbersPrompt({ ...queue, thing: 'star' })).toContain('Toca la tercera')
    expect(firstNumbersPrompt({ ...queue, thing: 'fish' })).toContain('Toca el tercero')
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_NUMBERS_GUIDED.map((g) => firstNumbersExpected(g.exercise))).toEqual([6, 8])
  })
})
