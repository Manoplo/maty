import { describe, expect, it } from 'vitest'
import {
  FIRST_GROUPS_GUIDED,
  firstGroupsCheck,
  firstGroupsExpected,
  firstGroupsPrompt,
  firstGroupsSeries,
  firstGroupsSolve,
  problemText,
  termsOf,
  type FirstGroupsExercise,
} from './generate-first-groups'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstGroupsSeries)
const of = <K extends FirstGroupsExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstGroupsExercise, { kind: K }> => e.kind === kind)

describe('firstGroupsSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstGroupsSeries(42)).toEqual(firstGroupsSeries(42))
    expect(firstGroupsSeries(42)).not.toEqual(firstGroupsSeries(43))
  })

  it('tiene 10 ejercicios distintos con todos los tipos', () => {
    for (const seed of SEEDS) {
      const series = firstGroupsSeries(seed)
      expect(series).toHaveLength(10)
      expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
      expect(new Set(series.map((e) => e.kind)).size).toBeGreaterThanOrEqual(9)
    }
  })

  it('los repartos y los grupos son exactos', () => {
    for (const e of [...of('share'), ...of('each')]) expect(e.total % e.plates).toBe(0)
    for (const e of of('groups')) expect(e.total % e.size).toBe(0)
  })

  it('los resultados caben en dos cifras y los grupos en los dibujos', () => {
    for (const e of all) {
      const answer = firstGroupsExpected(e)
      if (typeof answer === 'number' && e.kind !== 'times' && e.kind !== 'swap') expect(answer).toBeLessThanOrEqual(e.kind === 'product' ? 50 : 99)
      if (e.kind === 'total') expect(e.groups * e.size).toBeLessThanOrEqual(20)
    }
  })

  it('las opciones de multiplicar dan resultados distintos al correcto', () => {
    for (const e of [...of('times'), ...of('swap')]) {
      const [a, b] = e.kind === 'times' ? [e.groups, e.size] : [e.a, e.b]
      expect(e.options.filter(([x, y]) => x * y === a * b)).toHaveLength(1)
      expect(new Set(e.options.map(String)).size).toBe(3)
    }
  })

  it('continúa las tablas del 2, 5 y 10', () => {
    for (const e of of('skip')) expect(firstGroupsExpected(e) as number).toBe(termsOf(e.table, e.from, 4)[3])
    expect(termsOf(5, 1, 4)).toEqual([5, 10, 15, 20])
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstGroupsCheck(e, firstGroupsExpected(e))).toEqual({ correct: true })
      expect(`${firstGroupsPrompt(e)} ${firstGroupsSolve(e).join(' ')}`).not.toContain('undefined')
      if (e.kind === 'each' || e.kind === 'groups') expect(problemText(e)).not.toContain('undefined')
    }
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_GROUPS_GUIDED.map((g) => firstGroupsExpected(g.exercise))).toEqual([6, [4, 4]])
  })
})
