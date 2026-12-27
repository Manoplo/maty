import { describe, expect, it } from 'vitest'
import {
  areaDrawing,
  classifyByAngles,
  classifyBySides,
  FOURTH_AREAS_GUIDED,
  fourthAreasCheck,
  fourthAreasExpected,
  fourthAreasPrompt,
  fourthAreasSeries,
  fourthAreasSolve,
  optionsOf,
  QUADS,
  triangleByAngles,
  triangleBySides,
  type FourthAreasExercise,
} from './generate-fourth-areas'
import { areaOf } from './generate-shapes'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthAreasExercise['kind']>(kind: K) => ofKind(fourthAreasSeries, kind)

describeSeries('módulo 13 de 4.º', {
  series: fourthAreasSeries,
  expected: fourthAreasExpected,
  check: fourthAreasCheck,
  prompt: fourthAreasPrompt,
  solve: fourthAreasSolve,
  guided: FOURTH_AREAS_GUIDED,
  kinds: 10,
})

describe('triángulos y cuadriláteros', () => {
  it('clasifica por lados y por ángulos', () => {
    expect(classifyBySides([4, 4, 4])).toBe('equilátero')
    expect(classifyBySides([5, 8, 5])).toBe('isósceles')
    expect(classifyBySides([3, 4, 5])).toBe('escaleno')
    expect(classifyByAngles([90, 40, 50])).toBe('rectángulo')
    expect(classifyByAngles([60, 60, 60])).toBe('acutángulo')
    expect(classifyByAngles([120, 30, 30])).toBe('obtusángulo')
  })

  it('los triángulos de los ejercicios existen y sus ángulos suman 180°', () => {
    for (const e of of('triangle-sides')) {
      const [a, b, c] = e.sides
      expect(a + b).toBeGreaterThan(c)
      expect(a + c).toBeGreaterThan(b)
      expect(b + c).toBeGreaterThan(a)
      for (const [x, y] of triangleBySides(e.sides).points) expect(Number.isFinite(x + y)).toBe(true)
    }
    for (const e of of('triangle-angles')) {
      expect(e.angles.reduce((s, a) => s + a, 0)).toBe(180)
      expect(Math.min(...e.angles)).toBeGreaterThanOrEqual(15)
      for (const [x, y] of triangleByAngles(e.angles).points) expect(Number.isFinite(x + y)).toBe(true)
    }
  })

  it('la clasificación por lados sale de lo que se dibuja', () => {
    for (const e of of('triangle-sides')) {
      const [A, B, C] = triangleBySides(e.sides).points
      const d = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1])
      expect([d(B, C), d(A, C), d(A, B)].map((x) => Math.round(x))).toEqual([e.sides[0], e.sides[1], e.sides[2]])
    }
  })

  it('las opciones incluyen la respuesta buena y no se repiten', () => {
    for (const e of [...of('triangle-sides'), ...of('triangle-angles'), ...of('quad-name'), ...of('quad-property'), ...of('compare-area')]) {
      const values = optionsOf(e).map((o) => o.value)
      expect(new Set(values).size).toBe(values.length)
      expect(values).toContain(fourthAreasExpected(e))
    }
    expect(QUADS).toHaveLength(5)
  })
})

describe('áreas', () => {
  it('las áreas por fórmula son enteras y caben en tres cifras', () => {
    for (const e of [...of('area-rect'), ...of('area-triangle'), ...of('area-rhombus'), ...of('area-trapezoid')]) {
      const area = fourthAreasExpected(e) as number
      expect(Number.isInteger(area)).toBe(true)
      expect(area).toBeGreaterThan(0)
      expect(area).toBeLessThan(1000)
      expect(areaDrawing(e)).not.toBeNull()
    }
  })

  it('el trapecio tiene la base menor más corta y de la misma paridad', () => {
    for (const e of of('area-trapezoid')) {
      expect(e.minor).toBeLessThan(e.major)
      expect((e.major - e.minor) % 2).toBe(0)
    }
  })

  it('el triángulo es la mitad de su rectángulo', () => {
    expect(fourthAreasExpected({ kind: 'area-triangle', base: 8, height: 5, apex: 3 })).toBe(20)
    expect(fourthAreasExpected({ kind: 'area-rhombus', big: 6, small: 4 })).toBe(12)
    expect(fourthAreasExpected({ kind: 'area-trapezoid', major: 8, minor: 4, height: 3 })).toBe(18)
  })

  it('comparar áreas dice cuál tiene más cuadrados, o que son iguales', () => {
    for (const e of of('compare-area')) {
      const [a, b] = [areaOf(e.first), areaOf(e.second)]
      expect(fourthAreasExpected(e)).toBe(a === b ? 'igual' : a > b ? 'A' : 'B')
    }
    expect(of('compare-area').some((e) => areaOf(e.first) === areaOf(e.second))).toBe(true)
  })
})
