/** Recorrido común a todos los módulos: Mira → Prueba → Practica → Cromo. */
export type Stage = 'watch' | 'try' | 'practice'

export const GUIDED = 2
export const SERIES = 10
export const PASS = 8

export interface Session {
  stage: Stage
  /** Paso de la explicación. */
  step: number
  /** Semilla de la serie de práctica. */
  seed: number
  /** Un resultado por ejercicio resuelto en la fase actual. */
  results: boolean[]
}

export const startSession = (seed: number): Session => ({ stage: 'watch', step: 0, seed, results: [] })

export const toStage = (session: Session, stage: Stage): Session => ({ ...session, stage, results: [] })

export const record = (session: Session, correct: boolean): Session => ({
  ...session,
  results: [...session.results, correct],
})

export const newSeries = (session: Session, seed: number): Session => ({ ...toStage(session, 'practice'), seed })

export const score = (session: Session) => session.results.filter(Boolean).length

export const isSeriesOver = (session: Session) => session.stage === 'practice' && session.results.length >= SERIES

export const isPassed = (session: Session) => isSeriesOver(session) && score(session) >= PASS

/** Al volver, si la prueba guiada ya estaba resuelta se pasa a practicar. */
export const resume = (session: Session): Session =>
  session.stage === 'try' && session.results.length >= GUIDED ? toStage(session, 'practice') : session

export function isSession(value: unknown): value is Session {
  if (typeof value !== 'object' || value === null) return false
  const s = value as Record<string, unknown>
  return (
    (s.stage === 'watch' || s.stage === 'try' || s.stage === 'practice') &&
    Number.isInteger(s.step) &&
    Number.isInteger(s.seed) &&
    Array.isArray(s.results) &&
    s.results.every((r) => typeof r === 'boolean')
  )
}
