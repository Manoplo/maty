import { describe, expect, it } from 'vitest'
import {
  FOURTH_PRODUCTS_GUIDED,
  fourthProductsCheck,
  fourthProductsExpected,
  fourthProductsPrompt,
  fourthProductsSeries,
  fourthProductsSolve,
  fourthProductsStatement,
  propertyText,
  type FourthProductsExercise,
} from './generate-fourth-products'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthProductsExercise['kind']>(kind: K) => ofKind(fourthProductsSeries, kind)

describeSeries('módulo 3 de 4.º', {
  series: fourthProductsSeries,
  expected: fourthProductsExpected,
  check: fourthProductsCheck,
  prompt: fourthProductsPrompt,
  solve: fourthProductsSolve,
  guided: FOURTH_PRODUCTS_GUIDED,
  kinds: 7,
})

describe('multiplicación', () => {
  it('trae cuatro cuentas por serie, dos de una cifra y dos de dos', () => {
    const columns = fourthProductsSeries(9).filter((e) => e.kind === 'column')
    expect(columns).toHaveLength(4)
    expect(columns.filter((c) => c.b > 9)).toHaveLength(2)
  })

  it('los productos caben en cinco cifras y las unidades de abajo no son cero', () => {
    for (const e of of('column')) {
      expect(e.a * e.b).toBeLessThanOrEqual(99_999)
      if (e.b > 9) expect(e.b % 10).not.toBe(0)
    }
    for (const e of of('zeros')) {
      expect(e.n * e.by).toBeLessThanOrEqual(99_999)
      expect(e.n % 10).not.toBe(0)
    }
  })

  it('el enunciado de cada propiedad es una igualdad cierta', () => {
    for (const e of of('property')) {
      const { a, b, c } = e
      if (e.property === 'conmutativa') expect(a * b).toBe(b * a)
      if (e.property === 'asociativa') expect(a * b * c).toBe(a * (b * c))
      if (e.property === 'distributiva') expect(a * (b + c)).toBe(a * b + a * c)
      expect(propertyText(e)).toContain('=')
    }
  })

  it('el hueco de la distributiva da el producto por las unidades', () => {
    for (const e of of('split')) {
      expect(e.a * e.tens + (fourthProductsExpected(e) as number)).toBe(e.a * (e.tens + e.units))
      expect(fourthProductsStatement(e)).toContain(`${e.a} × ${e.tens + e.units}`)
    }
  })

  it('los problemas multiplican grupos iguales', () => {
    for (const e of of('problem')) {
      expect(fourthProductsExpected(e)).toBe(e.a * e.b)
      expect(fourthProductsStatement(e)).not.toContain('undefined')
    }
  })
})
