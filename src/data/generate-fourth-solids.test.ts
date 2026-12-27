import { describe, expect, it } from 'vitest'
import {
  basesOf,
  DESCRIPTIONS,
  FOURTH_SOLIDS_GUIDED,
  fourthSolidsCheck,
  fourthSolidsExpected,
  fourthSolidsPrompt,
  fourthSolidsSeries,
  fourthSolidsSolve,
  lateralPolygon,
  partsOfFamily,
  type FourthSolidsExercise,
} from './generate-fourth-solids'
import { describeSeries, ofKind } from './series-contract'
import { countOf, MESHES, SOLIDS } from './solids'

const of = <K extends FourthSolidsExercise['kind']>(kind: K) => ofKind(fourthSolidsSeries, kind)

describeSeries('módulo 14 de 4.º', {
  series: fourthSolidsSeries,
  expected: fourthSolidsExpected,
  check: fourthSolidsCheck,
  prompt: fourthSolidsPrompt,
  solve: fourthSolidsSolve,
  guided: FOURTH_SOLIDS_GUIDED,
  kinds: 10,
})

describe('cuerpos geométricos', () => {
  it('las fórmulas de prismas y pirámides coinciden con los cuerpos dibujados', () => {
    const pairs = [
      ['prisma', 3, 'triangular-prism'],
      ['prisma', 5, 'pentagonal-prism'],
      ['prisma', 4, 'cube'],
      ['pirámide', 3, 'triangular-pyramid'],
      ['pirámide', 4, 'square-pyramid'],
      ['pirámide', 5, 'pentagonal-pyramid'],
    ] as const
    for (const [family, sides, solid] of pairs) {
      for (const part of ['faces', 'edges', 'vertices'] as const) {
        expect(partsOfFamily(family, sides, part), `${solid} ${part}`).toBe(countOf(solid, part))
      }
    }
    expect(Object.keys(MESHES)).toHaveLength(7)
  })

  it('las caras laterales: cuadrados en el cubo, rectángulos en los prismas y triángulos en las pirámides', () => {
    expect(lateralPolygon('cube')).toBe('cuadrados')
    expect(lateralPolygon('pentagonal-prism')).toBe('rectángulos')
    expect(lateralPolygon('square-pyramid')).toBe('triángulos')
  })

  it('cuenta las bases de cada cuerpo', () => {
    expect(SOLIDS.map(basesOf)).toEqual([2, 2, 2, 2, 1, 1, 1, 2, 1, 0])
  })

  it('un prisma hexagonal tiene 8 caras, 18 aristas y 12 vértices', () => {
    expect(partsOfFamily('prisma', 6, 'faces')).toBe(8)
    expect(partsOfFamily('prisma', 6, 'edges')).toBe(18)
    expect(partsOfFamily('prisma', 6, 'vertices')).toBe(12)
  })

  it('las opciones de nombre son cuatro distintas con la buena una sola vez', () => {
    for (const e of [...of('name'), ...of('net'), ...of('object')]) {
      expect(new Set(e.options).size).toBe(4)
      expect(e.options.filter((o) => o === fourthSolidsExpected(e))).toHaveLength(1)
    }
  })

  it('cada descripción tiene un cuerpo distinto', () => {
    expect(new Set(DESCRIPTIONS.map((d) => d.solid)).size).toBe(DESCRIPTIONS.length)
  })

  it('el prisma general y el lateral usan bases de 5 a 8 lados', () => {
    for (const e of of('general')) expect([6, 7, 8]).toContain(e.sides)
    for (const e of of('lateral')) expect(fourthSolidsExpected(e)).toBe(e.sides)
  })
})
