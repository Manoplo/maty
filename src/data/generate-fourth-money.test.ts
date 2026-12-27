import { describe, expect, it } from 'vitest'
import {
  FOURTH_MONEY_GUIDED,
  fourthMoneyCheck,
  fourthMoneyExpected,
  fourthMoneyPrompt,
  fourthMoneySeries,
  fourthMoneySolve,
  fourthMoneyStatement,
  moneyWords,
  sumOf,
  type FourthMoneyExercise,
} from './generate-fourth-money'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthMoneyExercise['kind']>(kind: K) => ofKind(fourthMoneySeries, kind)

describeSeries('módulo 8 de 4.º', {
  series: fourthMoneySeries,
  expected: fourthMoneyExpected,
  check: fourthMoneyCheck,
  prompt: fourthMoneyPrompt,
  solve: fourthMoneySolve,
  guided: FOURTH_MONEY_GUIDED,
  kinds: 10,
})

describe('euros y céntimos', () => {
  it('lee los precios en euros y céntimos', () => {
    expect(moneyWords(345)).toBe('3 euros con 45 céntimos')
    expect(moneyWords(101)).toBe('1 euro con 1 céntimo')
    expect(moneyWords(300)).toBe('3 euros')
    expect(moneyWords(45)).toBe('45 céntimos')
  })

  it('los precios tienen céntimos de verdad y caben en el teclado', () => {
    for (const e of [...of('cents-to-euros'), ...of('euros-to-cents'), ...of('read-price')]) {
      expect(e.cents % 100).not.toBe(0)
      expect(e.cents).toBeLessThan(1000)
    }
  })

  it('las opciones son cuatro, distintas, con la buena una sola vez', () => {
    for (const e of [...of('cents-to-euros'), ...of('read-price')]) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === e.cents)).toHaveLength(1)
    }
    for (const e of of('fraction')) {
      expect(new Set(e.options).size).toBe(e.options.length)
      expect(e.options.filter((o) => o === fourthMoneyExpected(e))).toHaveLength(1)
    }
  })

  it('de los tres montones solo uno suma el precio y no hay dos iguales', () => {
    for (const e of of('pay')) {
      expect(e.options).toHaveLength(e.options.length)
      expect(e.options.filter((pieces) => sumOf(pieces) === e.target)).toHaveLength(1)
      expect(sumOf(e.options[e.answer])).toBe(e.target)
      expect(new Set(e.options.map(sumOf)).size).toBe(e.options.length)
    }
  })

  it('el cambio, las compras y el total dan dinero positivo', () => {
    for (const e of [...of('change'), ...of('buy-sub'), ...of('buy-sum'), ...of('total')]) {
      expect(fourthMoneyExpected(e) as number).toBeGreaterThan(0)
      expect(fourthMoneyExpected(e) as number).toBeLessThan(10_000)
    }
    for (const e of of('total')) {
      expect(e.pieces.length).toBeLessThanOrEqual(6)
    }
  })

  it('los problemas se escriben con el dinero en euros con dos decimales', () => {
    for (const e of [...of('change'), ...of('buy-sum'), ...of('buy-sub')]) {
      expect(fourthMoneyStatement(e)).toMatch(/\d,\d\d €/)
    }
  })

  it('compara dos precios distintos', () => {
    for (const e of of('compare')) expect(e.a).not.toBe(e.b)
  })
})
