import { describe, expect, it } from 'vitest'
import {
  TABLES_GUIDED,
  tablesCheck,
  tablesExpected,
  tablesFact,
  tablesPrompt,
  tablesSeries,
  tablesSolve,
  type TablesExercise,
} from './generate-tables'
import { FACT_KEYS, factKey } from './times-table'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(tablesSeries)

describe('tablesSeries', () => {
  it('da 10 ejercicios reproducibles, sin repetir productos', () => {
    expect(tablesSeries(3)).toEqual(tablesSeries(3))
    for (const seed of SEEDS) {
      const series = tablesSeries(seed)
      expect(series).toHaveLength(10)
      const products = series.flatMap((e) => (e.kind === 'product' ? [factKey(e.a, e.b)] : []))
      expect(new Set(products).size).toBe(4)
    }
  })

  it('acepta su solución, la explica y cabe en el teclado', () => {
    for (const e of [...ALL, ...TABLES_GUIDED.map((g) => g.exercise)]) {
      expect(tablesCheck(e, tablesExpected(e))).toEqual({ correct: true })
      expect([tablesPrompt(e), ...tablesSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
      expect(tablesExpected(e)).toBeLessThanOrEqual(9999)
    }
  })

  it('en la suma repetida solo una opción vale lo mismo', () => {
    for (const e of ALL) {
      if (e.kind !== 'repeated') continue
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options.map(([text]) => text)).size).toBe(4)
      expect(e.options.filter(([, value]) => value === e.a * e.b)).toHaveLength(1)
      expect(e.options[e.answer][0]).toBe(`${e.a} × ${e.b}`)
    }
  })

  it('solo anota en la tabla resultados que existen en ella', () => {
    for (const e of ALL) {
      const fact = tablesFact(e)
      if (fact) expect(FACT_KEYS).toContain(factKey(...fact))
    }
    const double: TablesExercise = { kind: 'times', times: 2, n: 14 }
    expect(tablesFact(double)).toBeNull()
  })
})
