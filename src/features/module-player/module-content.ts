import type { ComponentType } from 'react'

export interface LessonStep {
  /** Lo que cuenta Maty: una o dos frases. */
  say: string
  Scene: ComponentType
}

export interface ExerciseProps<E, A> {
  exercise: E
  /** El ejercicio ya está resuelto: no admite respuestas. */
  locked: boolean
  onAnswer: (answer: A) => void
}

export type Verdict = { correct: boolean; hint?: string }

/**
 * Lo propio de cada módulo. El recorrido, los intentos, el guardado, Maty y los
 * sonidos son comunes y no saben qué forma tiene un ejercicio.
 */
export interface ModuleContent<E = unknown, A = unknown> {
  steps: LessonStep[]
  /** Los dos ejercicios de «Prueba», con su pista. */
  guided: { exercise: E; hint: string }[]
  /** La serie de 10 de «Practica»; la misma semilla da la misma serie. */
  series: (seed: number) => E[]
  prompt: (exercise: E) => string
  /** Al fallar, `hint` señala dónde está el error. */
  check: (exercise: E, answer: A) => Verdict
  /** La solución explicada, frase a frase. */
  solve: (exercise: E) => string[]
  Exercise: ComponentType<ExerciseProps<E, A>>
}

/** Comprueba los tipos del módulo y se los oculta al motor común. */
export const defineModule = <E, A>(content: ModuleContent<E, A>) => content as unknown as ModuleContent
