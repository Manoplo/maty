// La tabla pitagórica: qué resultados se dominan, su práctica y sus explicaciones.
import { createRandom } from '../lib/random-seed.ts'

export const FACTORS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const
/** Aciertos necesarios para dar un resultado por dominado. */
export const MASTERY = 2

/** Aciertos de cada resultado. `3 × 7` y `7 × 3` comparten clave. */
export type Facts = Record<string, number>

export const factKey = (a: number, b: number) => `${Math.min(a, b)}x${Math.max(a, b)}`

export const FACT_KEYS = FACTORS.flatMap((a) => FACTORS.filter((b) => b >= a).map((b) => factKey(a, b)))

export type FactState = 'new' | 'started' | 'mastered'

export function factState(facts: Facts, a: number, b: number): FactState {
  const hits = facts[factKey(a, b)] ?? 0
  return hits >= MASTERY ? 'mastered' : hits > 0 ? 'started' : 'new'
}

export const masteredCount = (facts: Facts) => FACT_KEYS.filter((key) => (facts[key] ?? 0) >= MASTERY).length

export const isTableMastered = (facts: Facts, table: number) =>
  FACTORS.every((n) => factState(facts, table, n) === 'mastered')

export interface Fact {
  table: number
  n: number
}

/** Los diez resultados de una tabla, desordenados. */
export const factSeries = (table: number, seed: number): Fact[] =>
  createRandom(seed)
    .shuffle(FACTORS)
    .map((n) => ({ table, n }))

export function checkFact({ table, n }: Fact, answer: number) {
  return answer === table * n
    ? { correct: true }
    : { correct: false, hint: `Casi. Piensa en ${n} ${n === 1 ? 'vez' : 'veces'} ${table}.` }
}

/** Explica un resultado apoyándose en otro más fácil. */
export function explainFact({ table, n }: Fact): string[] {
  const product = table * n
  const result = `${table} × ${n} = ${product}.`
  if (n === 1) return [`Una vez ${table} es ${table}.`, result]
  if (n === 10) return [`Diez veces ${table} son ${table} decenas.`, result]
  if (n <= 5) return [`Suma ${n} veces: ${Array(n).fill(table).join(' + ')} = ${product}.`, result]
  const extra = n - 5
  return [
    `Empieza por ${table} × 5 = ${table * 5}.`,
    `Faltan ${extra} ${extra === 1 ? 'vez' : 'veces'} ${table}: ${table * 5} + ${table * extra} = ${product}.`,
    result,
  ]
}
