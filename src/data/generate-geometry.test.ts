import { describe, expect, it } from 'vitest'
import {
  angleKind,
  BOARD,
  GEOMETRY_GUIDED,
  geometryCheck,
  geometryExpected,
  geometryPrompt,
  geometrySeries,
  geometrySolve,
  isSymmetric,
  mirror,
  type GeometryExercise,
} from './generate-geometry'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(geometrySeries)
const of = <K extends GeometryExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<GeometryExercise, { kind: K }> => e.kind === kind)
const left = (cell: number) => cell % BOARD.columns < BOARD.columns / 2
const inside = (cell: number) => cell >= 0 && cell < BOARD.columns * BOARD.rows

describe('geometrySeries', () => {
  it('da 10 ejercicios reproducibles, sin repetir posición ni ángulo', () => {
    expect(geometrySeries(3)).toEqual(geometrySeries(3))
    for (const seed of SEEDS) {
      const series = geometrySeries(seed)
      expect(series).toHaveLength(10)
      const relations = series.flatMap((e) => (e.kind === 'relation' ? [e.answer] : []))
      const angles = series.flatMap((e) => (e.kind === 'angle' ? [angleKind(e.degrees)] : []))
      expect(new Set(relations).size).toBe(2)
      expect(new Set(angles).size).toBe(2)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...GEOMETRY_GUIDED.map((g) => g.exercise)]) {
      expect(geometryCheck(e, geometryExpected(e))).toEqual({ correct: true })
      expect([geometryPrompt(e), ...geometrySolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('los ángulos agudos y obtusos se distinguen del recto', () => {
    for (const e of of('angle')) {
      if (e.degrees !== 90) expect(Math.abs(e.degrees - 90)).toBeGreaterThanOrEqual(25)
    }
    expect([30, 90, 120, 180].map(angleKind)).toEqual(['agudo', 'recto', 'obtuso', 'llano'])
  })

  it('las posiciones ofrecen cuatro casillas distintas', () => {
    for (const e of of('locate')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(e.cell)
      expect(e.options.every((c) => /^[A-E][1-5]$/.test(c))).toBe(true)
    }
  })

  it('solo una figura es simétrica', () => {
    for (const e of of('which-symmetric')) {
      expect(e.options.map(isSymmetric).filter(Boolean)).toHaveLength(1)
      expect(isSymmetric(e.options[e.answer])).toBe(true)
      expect(e.options.flat().every(inside)).toBe(true)
      expect(e.options.every((cells) => new Set(cells).size === cells.length)).toBe(true)
    }
  })

  it('la figura por completar está en la mitad izquierda y su reflejo en la derecha', () => {
    for (const e of of('complete')) {
      const solution = geometryExpected(e) as number[]
      expect(e.left.every((cell) => inside(cell) && left(cell))).toBe(true)
      expect(solution.every((cell) => inside(cell) && !left(cell))).toBe(true)
      expect(isSymmetric([...e.left, ...solution])).toBe(true)
    }
    expect(mirror(0)).toBe(5)
    expect(mirror(8)).toBe(9)
  })

  it('distingue entre casillas que faltan y casillas que sobran', () => {
    const e: GeometryExercise = { kind: 'complete', left: [8, 14] }
    expect(geometryCheck(e, [9]).hint).toBe('Vas bien, pero faltan casillas.')
    expect(geometryCheck(e, [9, 16]).hint).toMatch(/no tienen pareja/)
  })
})
