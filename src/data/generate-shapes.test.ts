import { describe, expect, it } from 'vitest'
import {
  areaOf,
  edgesOf,
  lShape,
  perimeterOf,
  rectangle,
  SHAPES_GUIDED,
  shapesCheck,
  shapesExpected,
  shapesPrompt,
  shapesSeries,
  shapesSolve,
  type ShapesExercise,
} from './generate-shapes'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(shapesSeries)
const of = <K extends ShapesExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<ShapesExercise, { kind: K }> => e.kind === kind)

describe('figuras sobre la cuadrícula', () => {
  it('el perímetro y el área de un rectángulo son los de siempre', () => {
    expect(perimeterOf(rectangle(5, 3))).toBe(16)
    expect(areaOf(rectangle(4, 3))).toBe(12)
    expect(perimeterOf(rectangle(1, 1))).toBe(4)
  })

  it('una figura en L pierde área pero no perímetro', () => {
    const shape = lShape(5, 3, 2, 1)
    expect(areaOf(shape)).toBe(13)
    expect(perimeterOf(shape)).toBe(2 * (5 + 3))
    expect(edgesOf(shape)).toHaveLength(16)
  })
})

describe('shapesSeries', () => {
  it('da 10 ejercicios reproducibles, sin repetir número de lados', () => {
    expect(shapesSeries(3)).toEqual(shapesSeries(3))
    for (const seed of SEEDS) {
      const series = shapesSeries(seed)
      expect(series).toHaveLength(10)
      const polygons = series.flatMap((e) =>
        e.kind === 'polygon-name' || e.kind === 'vertices' || (e.kind === 'is-polygon' && e.sides > 0) ? [e.sides] : [],
      )
      expect(new Set(polygons).size).toBe(polygons.length)
    }
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...SHAPES_GUIDED.map((g) => g.exercise)]) {
      expect(shapesCheck(e, shapesExpected(e))).toEqual({ correct: true })
      expect([shapesPrompt(e), ...shapesSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('los rectángulos caben en la cuadrícula y el cuadrado se distingue del rectángulo', () => {
    for (const e of of('rect-kind')) {
      expect(e.footprint.cells).toHaveLength(e.footprint.columns * e.footprint.rows)
      expect(shapesExpected(e)).toBe(e.footprint.columns === e.footprint.rows ? 'cuadrado' : 'rectángulo')
    }
    expect(new Set(of('rect-kind').map(shapesExpected))).toEqual(new Set(['cuadrado', 'rectángulo']))
  })

  it('las respuestas numéricas caben en el teclado', () => {
    for (const e of [...of('perimeter-grid'), ...of('area-grid'), ...of('perimeter-sides')]) {
      const answer = Number(shapesExpected(e))
      expect(answer).toBeGreaterThan(0)
      expect(answer).toBeLessThan(10000)
    }
  })

  it('cada serie lleva dos perímetros distintos, un rectángulo y una L', () => {
    for (const seed of SEEDS) {
      const series = shapesSeries(seed)
      const perimeters = series.flatMap((e) => (e.kind === 'perimeter-grid' ? [shapesExpected(e)] : []))
      expect(new Set(perimeters).size).toBe(2)
      const areas = series.flatMap((e) => (e.kind === 'area-grid' ? [e.footprint] : []))
      expect(areas.filter((f) => f.cells.length === f.columns * f.rows)).toHaveLength(1)
    }
    for (const e of of('perimeter-grid')) expect(shapesExpected(e)).toBe(2 * (e.footprint.columns + e.footprint.rows))
  })

  it('al fallar un perímetro distingue entre contar de menos y de más', () => {
    const e: ShapesExercise = { kind: 'perimeter-grid', footprint: rectangle(4, 2) }
    expect(shapesCheck(e, 8).hint).toMatch(/Faltan/)
    expect(shapesCheck(e, 20).hint).toMatch(/de más/)
  })

  it('un no polígono solo aparece con 0 lados y ofrece tres dibujos', () => {
    const not = of('is-polygon').filter((e) => e.sides === 0)
    expect(not.length).toBeGreaterThan(0)
    expect(new Set(not.map((e) => e.variant))).toEqual(new Set([0, 1, 2]))
    expect(not.every((e) => shapesExpected(e) === 'no')).toBe(true)
  })
})
