import { describe, expect, it } from 'vitest'
import {
  centuryOf,
  clockText,
  FOURTH_TIME_GUIDED,
  fourthTimeCheck,
  fourthTimeExpected,
  fourthTimePrompt,
  fourthTimeSeries,
  fourthTimeSolve,
  isLeap,
  MONTHS,
  type FourthTimeExercise,
} from './generate-fourth-time'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthTimeExercise['kind']>(kind: K) => ofKind(fourthTimeSeries, kind)

describeSeries('módulo 10 de 4.º', {
  series: fourthTimeSeries,
  expected: fourthTimeExpected,
  check: fourthTimeCheck,
  prompt: fourthTimePrompt,
  solve: fourthTimeSolve,
  guided: FOURTH_TIME_GUIDED,
  kinds: 10,
})

describe('tiempo', () => {
  it('los años bisiestos son los múltiplos de 4 y nunca se pregunta por un siglo', () => {
    expect([2024, 2020, 1996].every(isLeap)).toBe(true)
    expect([2023, 2025, 2022].some(isLeap)).toBe(false)
    for (const e of of('leap')) expect(e.year % 100).not.toBe(0)
  })

  it('los siglos se cuentan de 1 a 100, de 101 a 200…', () => {
    expect([1, 100, 101, 1985, 2000, 2001].map(centuryOf)).toEqual([1, 1, 2, 20, 20, 21])
  })

  it('los meses suman 365 días', () => {
    expect(MONTHS.reduce((total, m) => total + m.days, 0)).toBe(365)
  })

  it('febrero tiene 29 días solo en año bisiesto', () => {
    expect(fourthTimeExpected({ kind: 'month', month: 1, leapYear: true })).toBe(29)
    expect(fourthTimeExpected({ kind: 'month', month: 1, leapYear: false })).toBe(28)
    expect(fourthTimeExpected({ kind: 'month', month: 3, leapYear: true })).toBe(30)
  })

  it('las horas de 12 horas llevan a. m. o p. m. según el mediodía', () => {
    expect(fourthTimeExpected({ kind: 'am-pm', hour: 15, minute: 20, options: [] })).toBe('3:20 p. m.')
    expect(fourthTimeExpected({ kind: 'am-pm', hour: 9, minute: 5, options: [] })).toBe('9:05 a. m.')
    expect(fourthTimeExpected({ kind: 'am-pm', hour: 12, minute: 0, options: [] })).toBe('12:00 p. m.')
  })

  it('las opciones de hora son cuatro distintas y con la buena una sola vez', () => {
    for (const e of [...of('read-clock'), ...of('am-pm'), ...of('to-complex'), ...of('century')]) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthTimeExpected(e))).toHaveLength(1)
    }
    for (const e of of('long-unit')) expect(e.options.filter((o) => o === fourthTimeExpected(e))).toHaveLength(1)
  })

  it('un intervalo acaba el mismo día', () => {
    for (const e of of('interval')) {
      expect(e.start + e.duration).toBeLessThan(24 * 60)
      expect(clockText(e.start)).toMatch(/^\d{1,2}:\d\d$/)
    }
  })

  it('pasar de horas y minutos a minutos y volver cuadra', () => {
    for (const e of of('to-simple')) expect(fourthTimeExpected(e)).toBe(e.hours * 60 + e.minutes)
    expect(fourthTimeExpected({ kind: 'to-complex', total: 135, options: [] })).toBe('2 h 15 min')
  })
})
