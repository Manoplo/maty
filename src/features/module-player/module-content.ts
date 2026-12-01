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
  /** La respuesta que se acaba de corregir como errónea, para señalarla. */
  rejected?: A
  /** Se acabaron los intentos: el ejercicio puede mostrar la solución. */
  revealed?: boolean
  onAnswer: (answer: A) => void
}

export type Verdict = { correct: boolean; hint?: string }

/** Lo que necesita una serie de ejercicios, venga de un módulo o de «Cuentas». */
export interface ExerciseContent<E = unknown, A = unknown> {
  /** La serie de 10; la misma semilla da la misma serie. */
  series: (seed: number) => E[]
  prompt: (exercise: E) => string
  /** Al fallar, `hint` señala dónde está el error. */
  check: (exercise: E, answer: A) => Verdict
  /** La solución explicada, frase a frase. */
  solve: (exercise: E) => string[]
  Exercise: ComponentType<ExerciseProps<E, A>>
  /** El resultado de la tabla pitagórica que se practica al acertarlo, si lo hay. */
  fact?: (exercise: E) => [number, number] | null
}

/**
 * Lo propio de cada módulo. El recorrido, los intentos, el guardado, Maty y los
 * sonidos son comunes y no saben qué forma tiene un ejercicio.
 */
export interface ModuleContent<E = unknown, A = unknown> extends ExerciseContent<E, A> {
  steps: LessonStep[]
  /** Los dos ejercicios de «Prueba», con su pista. */
  guided: { exercise: E; hint: string }[]
  /** Muestra en los ejercicios el selector de cómo se resta. */
  usesSubtractionMethod?: boolean
}

/** Comprueba los tipos del módulo y se los oculta al motor común. */
export const defineModule = <E, A>(content: ModuleContent<E, A>) => content as unknown as ModuleContent

export const defineExercises = <E, A>(content: ExerciseContent<E, A>) => content as unknown as ExerciseContent
