import { describe, expect, it } from 'vitest'
import {
  FIRST_TENS_GUIDED,
  firstTensCheck,
  firstTensExpected,
  firstTensPrompt,
  firstTensSeries,
  firstTensSolve,
  type FirstTensExercise,
} from './generate-first-tens'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstTensSeries)
const of = <K extends FirstTensExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstTensExercise, { kind: K }> => e.kind === kind)
const twoDigits = (n: number) => Number.isInteger(n) && n >= 10 && n <= 99

describe('firstTensSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstTensSeries(42)).toEqual(firstTensSeries(42))
    expect(firstTensSeries(42)).not.toEqual(firstTensSeries(43))
  })

  it('tiene 10 ejercicios de tipos distintos', () => {
    for (const seed of SEEDS) expect(new Set(firstTensSeries(seed).map((e) => e.kind)).size).toBe(10)
  })

  it('no se sale del 10 al 99, ni en las respuestas', () => {
    for (const e of all) {
      if ('n' in e) expect(twoDigits(e.n), JSON.stringify(e)).toBe(true)
      const answer = firstTensExpected(e)
      if (typeof answer === 'number' && e.kind !== 'place') expect(twoDigits(answer), JSON.stringify(e)).toBe(true)
    }
  })

  it('pregunta por cifras distintas para que no haya dudas entre decenas y unidades', () => {
    for (const e of of('place')) {
      expect(Math.floor(e.n / 10)).not.toBe(e.n % 10)
      expect(new Set(e.options).size).toBe(3)
    }
  })

  it('cruza de una decena a otra a veces', () => {
    expect(of('neighbor').some((e) => (e.n + e.offset) % 10 === (e.offset === 1 ? 0 : 9))).toBe(true)
  })

  it('ofrece un solo número con la paridad pedida y ordena números distintos', () => {
    for (const e of of('parity')) {
      const rest = e.parity === 'par' ? 0 : 1
      expect(e.options.filter((n) => n % 2 === rest)).toHaveLength(1)
      expect(new Set(e.options).size).toBe(3)
    }
    for (const e of of('order')) {
      expect(new Set(e.numbers).size).toBe(4)
      expect(e.numbers).not.toEqual(firstTensExpected(e))
    }
  })

  it('cuenta de diez en diez sin salir de la tabla', () => {
    for (const e of of('tens')) expect(twoDigits(firstTensExpected(e) as number)).toBe(true)
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstTensCheck(e, firstTensExpected(e))).toEqual({ correct: true })
      expect(`${firstTensPrompt(e)} ${firstTensSolve(e).join(' ')}`).not.toContain('undefined')
    }
  })

  it('señala si fallan las decenas o las unidades al construir', () => {
    expect(firstTensCheck({ kind: 'build', n: 35 }, [5, 3]).hint).toContain('decenas')
    expect(firstTensCheck({ kind: 'build', n: 35 }, [3, 4]).hint).toContain('unidades')
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_TENS_GUIDED.map((g) => firstTensExpected(g.exercise))).toEqual([[3, 5], 52])
  })
})
