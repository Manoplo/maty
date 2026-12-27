import { describe, expect, it } from 'vitest'
import {
  FOURTH_DECIMALS_GUIDED,
  fourthDecimalsCheck,
  fourthDecimalsExpected,
  fourthDecimalsPrompt,
  fourthDecimalsSeries,
  fourthDecimalsSolve,
  type FourthDecimalsExercise,
} from './generate-fourth-decimals'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthDecimalsExercise['kind']>(kind: K) => ofKind(fourthDecimalsSeries, kind)

describeSeries('módulo 7 de 4.º', {
  series: fourthDecimalsSeries,
  expected: fourthDecimalsExpected,
  check: fourthDecimalsCheck,
  prompt: fourthDecimalsPrompt,
  solve: fourthDecimalsSolve,
  guided: FOURTH_DECIMALS_GUIDED,
  kinds: 10,
})

describe('decimales', () => {
  it('las opciones son cuatro, distintas, y la buena aparece una sola vez', () => {
    for (const e of [...of('grid-read'), ...of('frac-to-dec'), ...of('words'), ...of('line'), ...of('round')]) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthDecimalsExpected(e))).toHaveLength(1)
    }
    for (const e of of('dec-to-frac')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthDecimalsExpected(e))).toHaveLength(1)
    }
  })

  it('la cuadrícula pintada tiene entre 1 y 99 cuadrados', () => {
    for (const e of of('grid-read')) expect(e.hundredths).toBeGreaterThan(0)
    for (const e of of('grid-read')) expect(e.hundredths).toBeLessThan(100)
  })

  it('la flecha de la recta está dentro de la recta y no en un extremo', () => {
    for (const e of of('line')) {
      expect(e.hundredths).toBeGreaterThan(e.from)
      expect(e.hundredths).toBeLessThan(e.to)
      expect((e.hundredths - e.from) % e.step).toBe(0)
    }
  })

  it('al comparar, el signo sale del valor y no de la longitud', () => {
    for (const e of of('compare')) {
      const sign = fourthDecimalsExpected(e)
      expect(sign).toBe(e.a === e.b ? '=' : e.a > e.b ? '>' : '<')
    }
    expect(fourthDecimalsExpected({ kind: 'compare', a: 50, b: 49, aText: '0,5', bText: '0,49' })).toBe('>')
  })

  it('ordena cuatro decimales distintos', () => {
    for (const e of of('order')) {
      expect(new Set(e.numbers).size).toBe(4)
      const sorted = fourthDecimalsExpected(e) as number[]
      expect(sorted).toEqual(sorted.toSorted((a, b) => a - b))
    }
  })

  it('redondea sin quedarse igual y a unidades o décimas', () => {
    for (const e of of('round')) {
      const step = e.to === 'unidades' ? 100 : 10
      expect(e.hundredths % step).not.toBe(0)
      expect((fourthDecimalsExpected(e) as number) % step).toBe(0)
    }
    expect(fourthDecimalsExpected({ kind: 'round', hundredths: 347, to: 'décimas', options: [] })).toBe(350)
    expect(fourthDecimalsExpected({ kind: 'round', hundredths: 347, to: 'unidades', options: [] })).toBe(300)
  })

  it('las sumas y restas dan resultados positivos y obligan a alinear las comas', () => {
    for (const e of of('add-sub')) {
      expect(fourthDecimalsExpected(e) as number).toBeGreaterThan(0)
      expect(e.a % 10 === 0 || e.b % 10 === 0).toBe(true)
    }
  })

  it('la cifra por la que se pregunta es la de su posición', () => {
    expect(fourthDecimalsExpected({ kind: 'place', hundredths: 347, place: 'décimas' })).toBe(4)
    expect(fourthDecimalsExpected({ kind: 'place', hundredths: 347, place: 'centésimas' })).toBe(7)
    expect(fourthDecimalsExpected({ kind: 'place', hundredths: 347, place: 'unidades' })).toBe(3)
  })
})
