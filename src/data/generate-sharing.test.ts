import { describe, expect, it } from 'vitest'
import {
  SHARING_GUIDED,
  sharingCheck,
  sharingExpected,
  sharingPrompt,
  sharingSeries,
  sharingSolve,
  type SharingExercise,
} from './generate-sharing'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(sharingSeries)

describe('sharingSeries', () => {
  it('da 10 ejercicios reproducibles, con tres repartos distintos y dos términos', () => {
    expect(sharingSeries(3)).toEqual(sharingSeries(3))
    for (const seed of SEEDS) {
      const series = sharingSeries(seed)
      expect(series).toHaveLength(10)
      const shares = series.flatMap((e) => (e.kind === 'share' ? [`${e.total} ${e.plates}`] : []))
      const terms = series.flatMap((e) => (e.kind === 'term' ? [e.term] : []))
      expect(new Set(shares).size).toBe(3)
      expect(new Set(terms).size).toBe(2)
    }
  })

  it('todas las divisiones son exactas y se explican', () => {
    for (const e of [...ALL, ...SHARING_GUIDED.map((g) => g.exercise)]) {
      expect(sharingCheck(e, sharingExpected(e))).toEqual({ correct: true })
      expect([sharingPrompt(e), ...sharingSolve(e)].join(' ')).not.toMatch(/undefined|NaN|\d[.,]\d/)
      for (const n of [sharingExpected(e)].flat()) expect(Number.isInteger(n) && n >= 0).toBe(true)
    }
  })

  it('los repartos con objetos caben en la pantalla', () => {
    for (const e of ALL) {
      if (e.kind !== 'share') continue
      expect(e.plates).toBeLessThanOrEqual(5)
      expect(e.total).toBeLessThanOrEqual(30)
    }
  })

  it('los términos y las divisiones no se confunden entre sí', () => {
    for (const e of ALL) {
      if (e.kind === 'term') expect(new Set(e.options).size).toBe(3)
      if (e.kind === 'expression') expect(new Set(e.options).size).toBe(3)
    }
  })

  it('distingue un reparto desigual de uno sin terminar', () => {
    const e: SharingExercise = { kind: 'share', total: 12, plates: 3 }
    expect(sharingCheck(e, [5, 4, 3]).hint).toMatch(/misma cantidad/)
    expect(sharingCheck(e, [3, 3, 3]).hint).toMatch(/sin repartir/)
  })
})
