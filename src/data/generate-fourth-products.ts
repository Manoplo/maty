// Módulo 3 de 4.º, «La multiplicación»: ejercicios, corrección y explicaciones.
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { checkAccount, explainAccount, resultDigits } from './generate-accounts'

export type Property = 'conmutativa' | 'asociativa' | 'distributiva'
export type Term = 'factor' | 'producto'

export type FourthProductsExercise =
  | { kind: 'column'; a: number; b: number }
  | { kind: 'zeros'; n: number; by: 10 | 100 | 1000 }
  | { kind: 'terms'; a: number; b: number; ask: Term }
  | { kind: 'property'; property: Property; a: number; b: number; c: number }
  /** `a × (tens + units) = a × tens + □`. */
  | { kind: 'split'; a: number; tens: number; units: number }
  | { kind: 'table'; a: number; b: number }
  | { kind: 'problem'; template: number; a: number; b: number }

export type FourthProductsAnswer = string[] | number | string

export const PROPERTIES: Property[] = ['conmutativa', 'asociativa', 'distributiva']
export const TERMS: Term[] = ['factor', 'producto']

export const PROBLEMS: ((a: string, b: string) => string)[] = [
  (a, b) => `En cada caja caben ${a} botes. ¿Cuántos botes hay en ${b} cajas?`,
  (a, b) => `Un autobús tiene ${a} asientos. ¿Cuántos asientos hay en ${b} autobuses?`,
  (a, b) => `Cada paquete trae ${a} folios. ¿Cuántos folios hay en ${b} paquetes?`,
]

const PROPERTY_NOTE: Record<Property, string> = {
  conmutativa: 'cambiar el orden de los factores no cambia el producto',
  asociativa: 'se pueden agrupar los factores como quieras',
  distributiva: 'multiplicar por una suma es multiplicar por cada sumando y sumar',
}

/** La igualdad que muestra una propiedad. */
export function propertyText({ property, a, b, c }: { property: Property; a: number; b: number; c: number }) {
  switch (property) {
    case 'conmutativa':
      return `${a} × ${b} = ${b} × ${a}`
    case 'asociativa':
      return `(${a} × ${b}) × ${c} = ${a} × (${b} × ${c})`
    case 'distributiva':
      return `${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ${c}`
  }
}

export const splitText = ({ a, tens, units }: { a: number; tens: number; units: number }) =>
  `${a} × ${tens + units} = ${f(a * tens)} + `

/** Cuentas de una cifra abajo (tres o cuatro arriba) o de dos cifras abajo; el producto no pasa de 99.999. */
function column(random: Random, twoDigits: boolean): FourthProductsExercise {
  const a = twoDigits ? random.int(12, 999) : random.int(120, 9999)
  // Sin ceros en las unidades del multiplicador: la primera fila no tendría nada que calcular.
  const b = twoDigits ? random.int(1, 9) * 10 + random.int(1, 9) : random.int(2, 9)
  return { kind: 'column', a, b }
}

function zeros(random: Random): FourthProductsExercise {
  const by = random.pick([10, 100, 1000] as const)
  const n = random.int(2, by === 1000 ? 99 : by === 100 ? 999 : 9999)
  // Sin ceros finales: así se ve cuántos se añaden.
  return { kind: 'zeros', n: n % 10 === 0 ? n + random.int(1, 9) : n, by }
}

function property(random: Random): FourthProductsExercise {
  return {
    kind: 'property',
    property: random.pick(PROPERTIES),
    a: random.int(2, 9),
    b: random.int(2, 9),
    c: random.int(2, 9),
  }
}

const SERIES_MAKERS: ((random: Random) => FourthProductsExercise)[] = [
  (random) => column(random, false),
  (random) => column(random, false),
  (random) => column(random, true),
  (random) => column(random, true),
  zeros,
  (random) => ({ kind: 'terms', a: random.int(3, 9), b: random.int(3, 9), ask: random.pick(TERMS) }),
  property,
  (random) => ({ kind: 'split', a: random.int(3, 9), tens: random.int(1, 9) * 10, units: random.int(3, 9) }),
  (random) => ({ kind: 'table', a: random.int(6, 9), b: random.int(6, 9) }),
  (random) => ({
    kind: 'problem',
    template: random.int(0, PROBLEMS.length - 1),
    a: random.int(15, 99),
    b: random.pick([random.int(3, 9), random.int(11, 35)]),
  }),
]

/** Cuatro cuentas, por 10, 100 o 1.000, los términos, una propiedad, la distributiva, una tabla y un problema. */
export function fourthProductsSeries(seed: number): FourthProductsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    SERIES_MAKERS.map((make) => {
      let exercise: FourthProductsExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_PRODUCTS_GUIDED: { exercise: FourthProductsExercise; hint: string }[] = [
  {
    exercise: { kind: 'column', a: 3256, b: 4 },
    hint: 'Multiplica cada cifra por el 4, de derecha a izquierda. Si pasas de 9, escribe la última cifra y llévate el resto.',
  },
  {
    exercise: { kind: 'zeros', n: 47, by: 100 },
    hint: 'Multiplicar por 100 es añadir dos ceros.',
  },
]

export function fourthProductsPrompt(e: FourthProductsExercise): string {
  switch (e.kind) {
    case 'column':
      return 'Haz la multiplicación'
    case 'zeros':
      return 'Calcula de cabeza'
    case 'terms':
      return `En esta multiplicación, ¿cómo se llama el ${e.ask === 'producto' ? e.a * e.b : e.a}?`
    case 'property':
      return '¿Qué propiedad se usa?'
    case 'split':
      return 'Completa la cuenta'
    case 'table':
      return `¿Cuánto es ${e.a} × ${e.b}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** Lo que se escribe como enunciado: la cuenta, la igualdad o el problema. */
export function fourthProductsStatement(e: FourthProductsExercise): string | null {
  switch (e.kind) {
    case 'zeros':
      return `${f(e.n)} × ${f(e.by)}`
    case 'terms':
      return `${e.a} × ${e.b} = ${e.a * e.b}`
    case 'property':
      return propertyText(e)
    case 'split':
      return splitText(e)
    case 'problem':
      return PROBLEMS[e.template](f(e.a), f(e.b))
    default:
      return null
  }
}

export function fourthProductsExpected(e: FourthProductsExercise): FourthProductsAnswer {
  switch (e.kind) {
    case 'column':
      return resultDigits({ op: 'multiplication', a: e.a, b: e.b })
    case 'zeros':
      return e.n * e.by
    case 'terms':
      return e.ask
    case 'property':
      return e.property
    case 'split':
      return e.a * e.units
    case 'table':
      return e.a * e.b
    case 'problem':
      return e.a * e.b
  }
}

function hint(e: Exclude<FourthProductsExercise, { kind: 'column' }>): string {
  switch (e.kind) {
    case 'zeros':
      return `Añade a ${f(e.n)} tantos ceros como tiene el ${f(e.by)}.`
    case 'terms':
      return 'Los números que se multiplican son los factores; el resultado es el producto.'
    case 'property':
      return 'Fíjate en qué cambia entre los dos lados: el orden, los paréntesis o el reparto.'
    case 'split':
      return 'Falta lo que sale de multiplicar por las unidades.'
    case 'table':
      return 'Piensa en la tabla: es sumar el mismo número varias veces.'
    case 'problem':
      return 'Hay grupos iguales: ¿cuántos grupos y cuántos en cada uno?'
  }
}

export function fourthProductsCheck(e: FourthProductsExercise, answer: FourthProductsAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'column') return checkAccount({ op: 'multiplication', a: e.a, b: e.b }, answer as string[])
  const correct = answer === fourthProductsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthProductsSolve(e: FourthProductsExercise): string[] {
  switch (e.kind) {
    case 'column':
      return explainAccount({ op: 'multiplication', a: e.a, b: e.b }, 'add-to-subtrahend')
    case 'zeros':
      return [`${f(e.by)} tiene ${String(e.by).length - 1} ceros: se añaden a ${f(e.n)}.`, `${f(e.n)} × ${f(e.by)} = ${f(e.n * e.by)}.`]
    case 'terms':
      return [
        `En ${e.a} × ${e.b} = ${e.a * e.b}, el ${e.a} y el ${e.b} son los factores.`,
        `El ${e.a * e.b} es el producto.`,
      ]
    case 'property':
      return [`Es la propiedad ${e.property}: ${PROPERTY_NOTE[e.property]}.`]
    case 'split':
      return [
        `${e.a} × ${e.tens} = ${f(e.a * e.tens)}.`,
        `Falta ${e.a} × ${e.units} = ${e.a * e.units}.`,
        `${f(e.a * e.tens)} + ${e.a * e.units} = ${f(e.a * (e.tens + e.units))}.`,
      ]
    case 'table':
      return [`${e.a} × ${e.b} = ${e.a * e.b}.`]
    case 'problem':
      return ['Hay grupos iguales: se multiplica.', `${f(e.a)} × ${f(e.b)} = ${f(e.a * e.b)}.`]
  }
}
