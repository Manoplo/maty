import { describe, expect, it } from 'vitest'
import {
  CHARTS_GUIDED,
  chartsCheck,
  chartsExpected,
  chartsPrompt,
  chartsSeries,
  chartsSolve,
  countBalls,
  SENTENCES,
  type ChartsExercise,
} from './generate-charts'

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919)
const ALL = SEEDS.flatMap(chartsSeries)
const of = <K extends ChartsExercise['kind']>(kind: K) =>
  ALL.filter((e): e is Extract<ChartsExercise, { kind: K }> => e.kind === kind)

describe('chartsSeries', () => {
  it('da 10 ejercicios reproducibles', () => {
    expect(chartsSeries(4)).toEqual(chartsSeries(4))
    for (const seed of SEEDS) expect(chartsSeries(seed)).toHaveLength(10)
  })

  it('acepta su solución y la explica', () => {
    for (const e of [...ALL, ...CHARTS_GUIDED.map((g) => g.exercise)]) {
      expect(chartsCheck(e, chartsExpected(e))).toEqual({ correct: true })
      expect([chartsPrompt(e), ...chartsSolve(e)].join(' ')).not.toMatch(/undefined|NaN/)
    }
  })

  it('las encuestas no repiten cantidades y las barras llegan como mucho a 10', () => {
    for (const e of ALL) {
      if (!('survey' in e)) continue
      expect(new Set(e.survey.values).size).toBe(4)
      if (e.kind.startsWith('bar')) expect(Math.max(...e.survey.values)).toBeLessThanOrEqual(10)
    }
  })

  it('en el pictograma ningún dibujo va a medias y caben seis', () => {
    for (const e of of('pictogram-read')) {
      for (const value of e.survey.values) {
        expect(value % e.key).toBe(0)
        expect(value / e.key).toBeLessThanOrEqual(6)
      }
    }
  })

  it('la diferencia siempre es positiva', () => {
    for (const e of of('bar-difference')) expect(Number(chartsExpected(e))).toBeGreaterThan(0)
  })

  it('cada serie lleva una bolsa posible y otra segura o imposible', () => {
    for (const seed of SEEDS) {
      const chances = chartsSeries(seed).flatMap((e) => (e.kind === 'chance' ? [chartsExpected(e)] : []))
      expect(chances.filter((c) => c === 'posible')).toHaveLength(1)
      expect(chances).toHaveLength(2)
    }
    expect(new Set(of('chance').map(chartsExpected))).toEqual(new Set(['seguro', 'posible', 'imposible']))
  })

  it('el color más probable gana sin empates', () => {
    for (const e of of('likely')) {
      const winner = chartsExpected(e) as Parameters<typeof countBalls>[1]
      for (const ball of new Set(e.balls)) {
        if (ball !== winner) expect(countBalls(e.balls, ball)).toBeLessThan(countBalls(e.balls, winner))
      }
    }
  })

  it('salen todas las frases', () => {
    expect(new Set(of('sentence').map((e) => e.sentence)).size).toBe(SENTENCES.length)
  })

  it('avisa si se cuentan los dibujos o se suma en vez de restar', () => {
    const survey = { theme: 0, values: [10, 20, 30, 40] }
    expect(chartsCheck({ kind: 'pictogram-read', survey, key: 10, pick: 2 }, 3).hint).toMatch(/dibujos\./)
    expect(chartsCheck({ kind: 'bar-difference', survey, first: 1, second: 0 }, 30).hint).toMatch(/resta/)
  })
})
