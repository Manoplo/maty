import { describe, expect, it } from 'vitest'
import {
  FARTHEST,
  FIRST_SPACE_GUIDED,
  GRID,
  firstSpaceCheck,
  firstSpaceExpected,
  firstSpacePrompt,
  firstSpaceSeries,
  firstSpaceSolve,
  routeText,
  walk,
  type Cell,
  type FirstSpaceExercise,
} from './generate-first-space'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const all = SEEDS.flatMap(firstSpaceSeries)
const of = <K extends FirstSpaceExercise['kind']>(kind: K) =>
  all.filter((e): e is Extract<FirstSpaceExercise, { kind: K }> => e.kind === kind)
const inside = ({ x, y }: Cell) => x >= 0 && x < GRID && y >= 0 && y < GRID

describe('firstSpaceSeries', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(firstSpaceSeries(42)).toEqual(firstSpaceSeries(42))
    expect(firstSpaceSeries(42)).not.toEqual(firstSpaceSeries(43))
  })

  it('tiene 10 ejercicios distintos con todos los tipos', () => {
    for (const seed of SEEDS) {
      const series = firstSpaceSeries(seed)
      expect(new Set(series.map((e) => JSON.stringify(e))).size).toBe(10)
      expect(new Set(series.map((e) => e.kind)).size).toBe(8)
    }
  })

  it('los caminos no se salen de la cuadrícula, ni a medias', () => {
    for (const e of of('route')) {
      expect(inside(walk(e.start, e.moves.slice(0, 1)))).toBe(true)
      expect(inside(walk(e.start, e.moves))).toBe(true)
      expect(e.moves.every((move) => move.steps > 0)).toBe(true)
    }
  })

  it('la estrella está en línea recta con el pez, en otra casilla', () => {
    for (const e of of('arrow')) {
      expect(inside(e.goal)).toBe(true)
      expect(Number(e.goal.x !== e.start.x) + Number(e.goal.y !== e.start.y)).toBe(1)
    }
  })

  it('pone cosas distintas a distancias que se distinguen', () => {
    for (const e of [...of('vertical'), ...of('side')]) expect(e.things[0]).not.toBe(e.things[1])
    for (const e of of('distance')) {
      expect(new Set(e.things).size).toBe(3)
      const sorted = e.distances.toSorted((a, b) => a - b)
      expect(sorted[0]).toBeGreaterThanOrEqual(1)
      expect(sorted[2]).toBeLessThanOrEqual(FARTHEST)
      expect(Math.min(sorted[1] - sorted[0], sorted[2] - sorted[1])).toBeGreaterThanOrEqual(2)
    }
  })
})

describe('corrección', () => {
  it('acepta la respuesta esperada y explica todos los ejercicios', () => {
    for (const e of all) {
      expect(firstSpaceCheck(e, firstSpaceExpected(e))).toEqual({ correct: true })
      expect(`${firstSpacePrompt(e)} ${firstSpaceSolve(e).join(' ')}`).not.toContain('undefined')
    }
  })

  it('dice el camino con palabras', () => {
    const route = FIRST_SPACE_GUIDED[1].exercise as Extract<FirstSpaceExercise, { kind: 'route' }>
    expect(routeText(route)).toBe('El pez avanza 2 a la derecha. Después, 1 hacia arriba.')
  })

  it('acierta los ejercicios guiados', () => {
    expect(FIRST_SPACE_GUIDED.map((g) => firstSpaceExpected(g.exercise))).toEqual(['apple', 10])
  })
})
