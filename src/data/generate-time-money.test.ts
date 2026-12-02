import { describe, expect, it } from 'vitest'
import {
  digital,
  numberOnDial,
  TIME_MONEY_GUIDED,
  timeMoneyCheck,
  timeMoneyExpected,
  timeMoneyPrompt,
  timeMoneySeries,
  timeMoneySolve,
  timeWords,
  total,
  type TimeMoneyExercise,
} from './generate-time-money'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(timeMoneySeries)
const of = <K extends TimeMoneyExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<TimeMoneyExercise, { kind: K }> => e.kind === kind)

describe('cómo se dice la hora', () => {
  it('en punto, y media, y cuarto, menos cuarto y de cinco en cinco', () => {
    expect(timeWords({ hour: 3, minute: 0 })).toBe('Las tres en punto')
    expect(timeWords({ hour: 1, minute: 0 })).toBe('La una en punto')
    expect(timeWords({ hour: 8, minute: 30 })).toBe('Las ocho y media')
    expect(timeWords({ hour: 4, minute: 15 })).toBe('Las cuatro y cuarto')
    expect(timeWords({ hour: 4, minute: 45 })).toBe('Las cinco menos cuarto')
    expect(timeWords({ hour: 2, minute: 35 })).toBe('Las tres menos veinticinco')
    expect(timeWords({ hour: 12, minute: 50 })).toBe('La una menos diez')
    expect(timeWords({ hour: 12, minute: 0 })).toBe('Las doce en punto')
  })

  it('escribe la hora como en un reloj digital y sabe en qué número está la aguja larga', () => {
    expect(digital({ hour: 7, minute: 5 })).toBe('7:05')
    expect([0, 5, 35, 55].map(numberOnDial)).toEqual([12, 1, 7, 11])
  })
})

describe('timeMoneySeries', () => {
  it('da 10 ejercicios reproducibles, con tres relojes distintos', () => {
    expect(timeMoneySeries(3)).toEqual(timeMoneySeries(3))
    for (const seed of SEEDS) {
      const series = timeMoneySeries(seed)
      expect(series).toHaveLength(10)
      const times = series.flatMap((e) => (e.kind === 'read-clock' || e.kind === 'say-time' ? [digital(e.time)] : []))
      expect(times).toHaveLength(4)
      expect(new Set(times).size).toBe(4)
      expect(series.filter((e) => e.kind === 'change')).toHaveLength(2)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...TIME_MONEY_GUIDED.map((g) => g.exercise)]) {
      expect(timeMoneyCheck(e, timeMoneyExpected(e))).toEqual({ correct: true })
      expect([timeMoneyPrompt(e), ...timeMoneySolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('cada reloj ofrece cuatro horas distintas y la correcta entre ellas', () => {
    for (const e of [...of('read-clock'), ...of('say-time')]) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(timeMoneyExpected(e))
    }
  })

  it('las horas son de cinco en cinco y de las tres clases', () => {
    for (const e of of('read-clock')) {
      expect(e.time.minute % 5).toBe(0)
      expect(e.time.hour).toBeGreaterThanOrEqual(1)
      expect(e.time.hour).toBeLessThanOrEqual(12)
    }
    for (const seed of SEEDS) {
      const minutes = timeMoneySeries(seed).flatMap((e) => (e.kind === 'read-clock' ? [e.time.minute] : []))
      expect(minutes.filter((m) => m === 0 || m === 30)).toHaveLength(1)
      expect(minutes.filter((m) => m === 15 || m === 45)).toHaveLength(1)
    }
  })

  it('las monedas suman menos de un euro y los billetes mezclan billetes y monedas', () => {
    for (const e of of('coins')) expect(total(e.pieces)).toBeLessThan(100)
    for (const e of of('notes')) {
      expect(total(e.pieces)).toBeLessThanOrEqual(60)
      expect(Math.max(...e.pieces)).toBeGreaterThanOrEqual(5)
    }
  })

  it('la vuelta es siempre positiva y cabe en el teclado', () => {
    for (const e of ALL) {
      const answer = timeMoneyExpected(e)
      if (typeof answer !== 'number') continue
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThan(10000)
    }
    for (const e of of('change')) expect(e.pay).toBeGreaterThan(e.price)
    expect(of('change').some((e) => e.cents)).toBe(true)
  })

  it('las compras se pagan con un billete que alcanza', () => {
    for (const e of of('shopping')) expect(e.pay).toBeGreaterThan(e.count * e.each)
  })

  it('pasa entre horas, días, semanas y años', () => {
    expect(timeMoneyExpected({ kind: 'time-convert', unit: 'h', amount: 3 })).toBe(180)
    expect(timeMoneyExpected({ kind: 'time-convert', unit: 'day', amount: 2 })).toBe(48)
    expect(timeMoneyExpected({ kind: 'time-convert', unit: 'week', amount: 4 })).toBe(28)
    expect(timeMoneyExpected({ kind: 'time-convert', unit: 'year', amount: 2 })).toBe(24)
    expect(new Set(of('time-convert').map((e) => e.unit)).size).toBe(4)
  })
})
