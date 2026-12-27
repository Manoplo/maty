import { describe, expect, it } from 'vitest'
import {
  CIRCLE_PARTS,
  FOURTH_GEOMETRY_GUIDED,
  fourthGeometryCheck,
  fourthGeometryExpected,
  fourthGeometryPrompt,
  fourthGeometrySeries,
  fourthGeometrySolve,
  POLYGON_NAMES,
  REGULAR_SIDES,
  type FourthGeometryExercise,
} from './generate-fourth-geometry'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthGeometryExercise['kind']>(kind: K) => ofKind(fourthGeometrySeries, kind)

describeSeries('módulo 9 de 4.º', {
  series: fourthGeometrySeries,
  expected: fourthGeometryExpected,
  check: fourthGeometryCheck,
  prompt: fourthGeometryPrompt,
  solve: fourthGeometrySolve,
  guided: FOURTH_GEOMETRY_GUIDED,
  kinds: 10,
})

describe('geometría', () => {
  it('el transportador ofrece cuatro ángulos distintos con el bueno una vez', () => {
    for (const e of of('measure')) {
      expect(e.options).toHaveLength(4)
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((d) => d === e.degrees)).toHaveLength(1)
      expect(e.degrees).not.toBe(90)
    }
  })

  it('el ángulo leído al revés siempre está entre las opciones', () => {
    for (const e of of('measure')) expect(e.options).toContain(180 - e.degrees)
  })

  it('el polígono regular es el de la figura 0 y es solo uno', () => {
    for (const e of of('regular')) {
      expect(e.variants[e.answer]).toBe(0)
      expect(new Set(e.variants).size).toBe(3)
    }
  })

  it('los polígonos tienen nombre y las opciones son cuatro distintas', () => {
    for (const sides of REGULAR_SIDES) expect(POLYGON_NAMES[sides]).toBeTruthy()
    for (const e of of('polygon-name')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(POLYGON_NAMES[e.sides])
    }
  })

  it('las partes de la circunferencia son seis y las opciones incluyen la buena', () => {
    expect(CIRCLE_PARTS).toHaveLength(6)
    for (const e of of('circle-part')) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options).toContain(e.part)
    }
  })

  it('el diámetro es el doble del radio', () => {
    expect(fourthGeometryExpected({ kind: 'radius-diameter', ask: 'diámetro', cm: 6 })).toBe(12)
    expect(fourthGeometryExpected({ kind: 'radius-diameter', ask: 'radio', cm: 6 })).toBe(6)
  })

  it('los perpendiculares se cortan a 90° y los secantes no', () => {
    for (const e of of('relation')) {
      if (e.answer === 'perpendiculares') expect(e.crossing).toBe(90)
      else expect(e.crossing).not.toBe(90)
    }
  })
})
