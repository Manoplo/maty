import { describe, expect, it } from 'vitest'
import {
  checkFact,
  explainFact,
  FACT_KEYS,
  factKey,
  FACTORS,
  factSeries,
  factState,
  isTableMastered,
  masteredCount,
} from './times-table'

describe('times-table', () => {
  it('hay 55 resultados distintos y no importa el orden', () => {
    expect(new Set(FACT_KEYS).size).toBe(55)
    expect(factKey(7, 3)).toBe(factKey(3, 7))
  })

  it('un resultado se domina con dos aciertos', () => {
    expect([0, 1, 2].map((hits) => factState({ '3x7': hits }, 7, 3))).toEqual(['new', 'started', 'mastered'])
    expect(masteredCount({ '3x7': 2, '4x4': 1 })).toBe(1)
  })

  it('una tabla se completa con sus diez resultados', () => {
    const facts = Object.fromEntries(FACTORS.map((n) => [factKey(6, n), 2]))
    expect(isTableMastered(facts, 6)).toBe(true)
    expect(isTableMastered(facts, 7)).toBe(false)
    expect(isTableMastered({ ...facts, '6x9': 1 }, 6)).toBe(false)
  })

  it('la serie pregunta una vez cada resultado', () => {
    const series = factSeries(8, 4)
    expect(series).toEqual(factSeries(8, 4))
    expect(series.map((f) => f.n).sort((a, b) => a - b)).toEqual([...FACTORS])
    expect(series.every((f) => f.table === 8)).toBe(true)
  })

  it('corrige y explica todos los resultados', () => {
    for (const table of FACTORS) {
      for (const fact of factSeries(table, 1)) {
        expect(checkFact(fact, fact.table * fact.n)).toEqual({ correct: true })
        expect(checkFact(fact, fact.table * fact.n + 1).correct).toBe(false)
        const lines = explainFact(fact)
        expect(lines.at(-1)).toBe(`${table} × ${fact.n} = ${table * fact.n}.`)
        expect(lines.join(' ')).not.toMatch(/undefined|NaN/)
      }
    }
    expect(explainFact({ table: 6, n: 7 })[1]).toBe('Faltan 2 veces 6: 30 + 12 = 42.')
  })
})
