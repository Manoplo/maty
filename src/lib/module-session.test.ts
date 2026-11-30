import { describe, expect, it } from 'vitest'
import { isPassed, isSeriesOver, isSession, newSeries, record, resume, startSession, toStage } from './module-session'

const practice = (results: boolean[]) => results.reduce(record, toStage(startSession(1), 'practice'))
const series = (correct: number) => Array.from({ length: 10 }, (_, i) => i < correct)

describe('module-session', () => {
  it('supera la serie con 8 de 10', () => {
    expect(isPassed(practice(series(8)))).toBe(true)
    expect(isPassed(practice(series(7)))).toBe(false)
  })

  it('no da por superada una serie a medias', () => {
    const half = practice(Array(8).fill(true))
    expect(isSeriesOver(half)).toBe(false)
    expect(isPassed(half)).toBe(false)
  })

  it('empieza otra serie desde cero', () => {
    expect(newSeries(practice(series(3)), 9)).toMatchObject({ stage: 'practice', seed: 9, results: [] })
  })

  it('al volver salta una prueba guiada ya resuelta', () => {
    const tried = record(toStage(startSession(1), 'try'), true)
    expect(resume(tried)).toBe(tried)
    expect(resume(record(tried, true))).toMatchObject({ stage: 'practice', results: [] })
  })

  it('reconoce una sesión guardada válida', () => {
    expect(isSession(startSession(1))).toBe(true)
    expect(isSession({ ...startSession(1), stage: 'otra' })).toBe(false)
    expect(isSession({ ...startSession(1), results: [1] })).toBe(false)
    expect(isSession(null)).toBe(false)
  })
})
