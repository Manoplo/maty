import { describe, expect, it } from 'vitest'
import { labelsOf } from './generate-charts'
import {
  DATA_EXAMPLES,
  DAYS,
  FOURTH_STATS_GUIDED,
  fourthStatsCheck,
  fourthStatsExpected,
  fourthStatsPrompt,
  fourthStatsSeries,
  fourthStatsSolve,
  type FourthStatsExercise,
} from './generate-fourth-stats'
import { describeSeries, ofKind } from './series-contract'

const of = <K extends FourthStatsExercise['kind']>(kind: K) => ofKind(fourthStatsSeries, kind)

describeSeries('módulo 4 de 4.º', {
  series: fourthStatsSeries,
  expected: fourthStatsExpected,
  check: fourthStatsCheck,
  prompt: fourthStatsPrompt,
  solve: fourthStatsSolve,
  guided: FOURTH_STATS_GUIDED,
  kinds: 9,
})

describe('estadística', () => {
  it('los votos de una encuesta son distintos y caben en la escala', () => {
    for (const e of [...of('tally'), ...of('frequency-total'), ...of('bar-read'), ...of('bar-difference')]) {
      expect(new Set(e.survey.values).size).toBe(4)
      expect(labelsOf(e.survey)).toHaveLength(4)
    }
    for (const e of of('bar-read')) {
      for (const v of e.survey.values) {
        expect(v).toBeLessThanOrEqual(20)
        expect(v % 2).toBe(0)
      }
    }
    for (const e of of('tally')) expect(Math.max(...e.survey.values)).toBeLessThanOrEqual(13)
  })

  it('un pictograma vale 2, 5 o 10 votos por dibujo', () => {
    for (const e of of('pictogram-read')) {
      expect([2, 5, 10]).toContain(e.key)
      for (const v of e.survey.values) expect(v % e.key).toBe(0)
    }
  })

  it('la diferencia entre barras es siempre positiva', () => {
    for (const e of of('bar-difference')) expect(fourthStatsExpected(e) as number).toBeGreaterThan(0)
  })

  it('los totales de las tablas de doble entrada suman la fila o la columna', () => {
    for (const e of of('double-total')) {
      const numbers = e.along === 'row' ? e.values[e.index] : e.values.map((r) => r[e.index])
      expect(fourthStatsExpected(e)).toBe(numbers.reduce((a, b) => a + b, 0))
    }
  })

  it('el día más cálido o más frío es único', () => {
    for (const e of of('record')) {
      expect(new Set(e.temperatures).size).toBe(5)
      expect(DAYS).toContain(fourthStatsExpected(e))
    }
  })

  it('los ejemplos de datos incluyen de los dos tipos', () => {
    expect(new Set(DATA_EXAMPLES.map((d) => d.type)).size).toBe(2)
  })
})
