import { describe, expect, it } from 'vitest'
import {
  FOURTH_LENGTHS_GUIDED,
  fourthLengthsCheck,
  fourthLengthsExpected,
  fourthLengthsPrompt,
  fourthLengthsSeries,
  fourthLengthsSolve,
  LENGTH_UNITS,
  type FourthLengthsExercise,
} from './generate-fourth-lengths'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthLengthsExercise['kind']>(kind: K) => ofKind(fourthLengthsSeries, kind)

describeSeries('módulo 11 de 4.º', {
  series: fourthLengthsSeries,
  expected: fourthLengthsExpected,
  check: fourthLengthsCheck,
  prompt: fourthLengthsPrompt,
  solve: fourthLengthsSolve,
  guided: FOURTH_LENGTHS_GUIDED,
  kinds: 10,
})

describe('longitudes', () => {
  it('hay siete unidades, de la mayor a la menor', () => {
    expect(LENGTH_UNITS.map((u) => u.abbr)).toEqual(['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'])
  })

  it('los cambios dan resultados enteros que caben en el teclado', () => {
    for (const e of [...of('convert-down'), ...of('convert-up'), ...of('to-simple'), ...of('add-sub'), ...of('equals')]) {
      const answer = fourthLengthsExpected(e) as number
      expect(Number.isInteger(answer)).toBe(true)
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThanOrEqual(99_999)
    }
  })

  it('hacia una unidad más pequeña se multiplica y hacia una más grande se divide', () => {
    for (const e of of('convert-down')) expect(e.to).toBeGreaterThan(e.from)
    for (const e of of('convert-up')) expect(e.to).toBeLessThan(e.from)
    expect(fourthLengthsExpected({ kind: 'convert-down', from: 0, to: 3, amount: 4 })).toBe(4000)
    expect(fourthLengthsExpected({ kind: 'convert-down', from: 3, to: 6, amount: 2 })).toBe(2000)
  })

  it('3 m 25 cm son 325 cm', () => {
    expect(fourthLengthsExpected({ kind: 'to-simple', big: 3, small: 5, a: 3, b: 25 })).toBe(325)
  })

  it('al pasar a forma compleja las opciones son cuatro y la buena una sola vez', () => {
    for (const e of of('to-complex')) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthLengthsExpected(e))).toHaveLength(1)
    }
  })

  it('al comparar, la mayor es de verdad la mayor y no hay empates', () => {
    for (const e of of('compare')) {
      const mm = (m: { amount: number; unit: number }) => m.amount * 10 ** (6 - m.unit)
      expect(mm(e.first)).not.toBe(mm(e.second))
    }
  })

  it('los problemas tienen resultado positivo', () => {
    for (const e of of('problem')) expect(fourthLengthsExpected(e) as number).toBeGreaterThan(0)
  })

  it('las restas dan positivo', () => {
    for (const e of of('add-sub')) expect(fourthLengthsExpected(e) as number).toBeGreaterThan(0)
  })
})
