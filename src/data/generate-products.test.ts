import { describe, expect, it } from 'vitest'
import { needsPartials, resultDigits } from './generate-accounts'
import {
  PRODUCTS_GUIDED,
  productsCheck,
  productsExpected,
  productsPrompt,
  productsSeries,
  productsSolve,
  type ProductsExercise,
} from './generate-products'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(productsSeries)
const solution = (e: ProductsExercise) => (e.kind === 'column' ? resultDigits(e) : productsExpected(e))

describe('productsSeries', () => {
  it('da 10 ejercicios reproducibles: tres cuentas por una cifra y dos por dos', () => {
    expect(productsSeries(3)).toEqual(productsSeries(3))
    for (const seed of SEEDS) {
      const series = productsSeries(seed)
      const columns = series.filter((e) => e.kind === 'column')
      expect(series).toHaveLength(10)
      expect(columns).toHaveLength(5)
      expect(columns.filter(needsPartials)).toHaveLength(2)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...PRODUCTS_GUIDED.map((g) => g.exercise)]) {
      expect(productsCheck(e, solution(e))).toEqual({ correct: true })
      expect([productsPrompt(e), ...productsSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las respuestas con teclado tienen como mucho cuatro cifras', () => {
    for (const e of ALL) {
      if (e.kind === 'zeros' || e.kind === 'problem') expect(e.a * e.b).toBeLessThanOrEqual(9999)
    }
  })

  it('en cada propiedad solo una opción vale lo mismo', () => {
    for (const e of ALL) {
      if (e.kind !== 'property') continue
      expect(new Set(e.options.map((o) => o.text)).size).toBe(3)
      expect(e.options.filter((o) => o.value === e.value)).toHaveLength(1)
    }
  })
})
