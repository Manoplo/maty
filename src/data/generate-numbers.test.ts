import { describe, expect, it } from 'vitest'
import {
  NUMBERS_GUIDED,
  numbersCheck,
  numbersExpected,
  numbersPrompt,
  numbersSeries,
  numbersSolve,
  type NumbersExercise,
} from './generate-numbers'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(numbersSeries)
const of = <K extends NumbersExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<NumbersExercise, { kind: K }> => e.kind === kind)
const inRange = (n: number) => Number.isInteger(n) && n >= 1000 && n <= 9999

describe('numbersSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(numbersSeries(42)).toEqual(numbersSeries(42))
    expect(numbersSeries(42)).not.toEqual(numbersSeries(43))
  })

  it('tiene 10 ejercicios distintos con todos los tipos', () => {
    for (const seed of SEEDS) {
      const series = numbersSeries(seed)
      expect(series).toHaveLength(10)
      expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
      expect(new Set(series.map((e) => e.kind)).size).toBe(9)
    }
  })

  it('nunca sale del rango de cuatro cifras', () => {
    for (const e of all) {
      const answer = numbersExpected(e)
      const numbers = [
        ...('n' in e ? [e.n] : []),
        ...('options' in e ? e.options : []),
        ...('numbers' in e ? e.numbers : []),
        ...(e.kind === 'compare' ? [e.a, e.b] : []),
        ...(e.kind === 'digit-value' || typeof answer !== 'number' ? [] : [answer]),
      ]
      expect(numbers.every(inRange), JSON.stringify(e)).toBe(true)
    }
  })

  it('pregunta por una cifra que aparece una sola vez', () => {
    for (const e of of('digit-value')) {
      expect([...String(e.n)].filter((d) => d === String(e.digit))).toHaveLength(1)
    }
  })

  it('ofrece un solo número con la paridad pedida', () => {
    for (const e of of('parity')) {
      const rest = e.parity === 'par' ? 0 : 1
      expect(e.options.filter((n) => n % 2 === rest)).toHaveLength(1)
      expect(new Set(e.options).size).toBe(4)
    }
  })

  it('ordena números distintos y redondea los que lo necesitan', () => {
    for (const e of of('order')) expect(new Set(e.numbers).size).toBe(4)
    for (const e of of('round')) expect(e.n % e.to).not.toBe(0)
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(numbersCheck(e, numbersExpected(e))).toEqual({ correct: true })
      expect(numbersPrompt(e)).toBeTruthy()
      expect(numbersSolve(e).join(' ')).not.toContain('undefined')
    }
  })

  it('señala las posiciones equivocadas', () => {
    expect(numbersCheck({ kind: 'read', n: 3425 }, 3452)).toEqual({
      correct: false,
      hint: 'Casi. Revisa las decenas y las unidades.',
    })
    expect(numbersCheck({ kind: 'build', n: 3425 }, 425).hint).toBe('Cuenta las cifras: faltan o sobran.')
  })

  it('redondea hacia arriba a partir de 5', () => {
    expect(numbersExpected({ kind: 'round', n: 3450, to: 100 })).toBe(3500)
    expect(numbersExpected({ kind: 'round', n: 3449, to: 100 })).toBe(3400)
  })

  it('acierta los ejercicios guiados', () => {
    expect(NUMBERS_GUIDED.map((g) => numbersExpected(g.exercise))).toEqual([2314, '>'])
  })
})
