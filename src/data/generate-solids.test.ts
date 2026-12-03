import { describe, expect, it } from 'vitest'
import { OBJECTS, SOLIDS_GUIDED, solidsCheck, solidsExpected, solidsPrompt, solidsSeries, solidsSolve } from './generate-solids'
import { countOf, POLYHEDRA, projectSolid, TURNS } from './solids'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(solidsSeries)

describe('poliedros', () => {
  it('tienen las caras, vértices y aristas de siempre', () => {
    const counts = (s: (typeof POLYHEDRA)[number]) => [countOf(s, 'faces'), countOf(s, 'vertices'), countOf(s, 'edges')]
    expect(counts('cube')).toEqual([6, 8, 12])
    expect(counts('triangular-prism')).toEqual([5, 6, 9])
    expect(counts('square-pyramid')).toEqual([5, 5, 8])
    expect(counts('pentagonal-prism')).toEqual([7, 10, 15])
  })

  it('cumplen Euler y cada arista une dos caras', () => {
    for (const solid of POLYHEDRA) {
      expect(countOf(solid, 'vertices') - countOf(solid, 'edges') + countOf(solid, 'faces')).toBe(2)
      expect(projectSolid(solid, TURNS[0]).edges.every((e) => e.faces.length === 2)).toBe(true)
    }
  })

  it('desde cualquier giro se distinguen todos los vértices y hay aristas escondidas', () => {
    for (const solid of POLYHEDRA) {
      for (const turn of TURNS) {
        const { points, edges } = projectSolid(solid, turn)
        points.forEach(([x, y], i) => {
          expect(x).toBeGreaterThan(0)
          expect(x).toBeLessThan(200)
          expect(y).toBeGreaterThan(0)
          expect(y).toBeLessThan(200)
          for (const [u, v] of points.slice(i + 1)) expect(Math.hypot(x - u, y - v)).toBeGreaterThan(8)
        })
        expect(edges.some((e) => e.hidden)).toBe(true)
        expect(edges.some((e) => !e.hidden)).toBe(true)
      }
    }
  })
})

describe('solidsSeries', () => {
  it('da 10 ejercicios reproducibles que cuentan tres cuerpos distintos', () => {
    expect(solidsSeries(5)).toEqual(solidsSeries(5))
    for (const seed of SEEDS) {
      const series = solidsSeries(seed)
      expect(series).toHaveLength(10)
      const counted = series.flatMap((e) => (e.kind === 'count' ? [e] : []))
      expect(new Set(counted.map((e) => e.solid)).size).toBe(3)
      expect(new Set(counted.map((e) => e.part)).size).toBe(3)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...SOLIDS_GUIDED.map((g) => g.exercise)]) {
      expect(solidsCheck(e, solidsExpected(e))).toEqual({ correct: true })
      expect([solidsPrompt(e), ...solidsSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las opciones son cuatro, distintas y con la buena', () => {
    for (const e of ALL) {
      if (e.kind !== 'name' && e.kind !== 'object' && e.kind !== 'net') continue
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(solidsExpected(e))
    }
  })

  it('salen todos los objetos y las dos clases de cuerpos', () => {
    expect(new Set(ALL.flatMap((e) => (e.kind === 'object' ? [e.object] : []))).size).toBe(OBJECTS.length)
    expect(new Set(ALL.flatMap((e) => (e.kind === 'round' ? [solidsExpected(e)] : [])))).toEqual(
      new Set(['poliedro', 'redondo']),
    )
  })
})
