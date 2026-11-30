/** «Cuentas»: series de práctica pura, fuera de los módulos. */
export const OPERATIONS = ['sum', 'subtraction'] as const
export const LEVELS = [1, 2, 3, 4] as const
export const SUBTRACTION_METHODS = ['add-to-subtrahend', 'borrow'] as const

export type Operation = (typeof OPERATIONS)[number]
export type Level = (typeof LEVELS)[number]
export type SubtractionMethod = (typeof SUBTRACTION_METHODS)[number]

export interface AccountSession {
  level: Level
  /** Semilla de la serie. */
  seed: number
  /** Un resultado por cuenta resuelta. */
  results: boolean[]
}

/** El nivel que se sugiere según el curso. */
export const suggestedLevel = (course: number): Level => LEVELS[Math.min(course, LEVELS.length) - 1]

export function isAccountSession(value: unknown): value is AccountSession {
  if (typeof value !== 'object' || value === null) return false
  const s = value as Record<string, unknown>
  return (
    LEVELS.some((level) => level === s.level) &&
    Number.isInteger(s.seed) &&
    Array.isArray(s.results) &&
    s.results.every((r) => typeof r === 'boolean')
  )
}
