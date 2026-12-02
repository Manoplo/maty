// Módulo 6 de 3.º, «Dividir es repartir»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'

export const TERMS = ['dividendo', 'divisor', 'cociente'] as const
export type Term = (typeof TERMS)[number]

export type SharingExercise =
  /** Repartir objetos tocando los platos. */
  | { kind: 'share'; total: number; plates: number }
  /** Cuántos tocan a cada uno. */
  | { kind: 'each'; template: number; total: number; plates: number }
  /** Cuántos grupos salen. */
  | { kind: 'groups'; template: number; total: number; size: number }
  /** Reconocer un término de `a : b`. */
  | { kind: 'term'; a: number; b: number; term: Term; options: number[] }
  /** `a : b` pensando en `b × ¿? = a`. */
  | { kind: 'inverse'; a: number; b: number }
  /** Qué división describe un reparto ya hecho. */
  | { kind: 'expression'; total: number; plates: number; options: string[]; answer: number }

export type SharingAnswer = number | number[]

export const EACH_PROBLEMS: ((total: number, plates: number) => string)[] = [
  (t, p) => `Hay ${t} galletas para repartir en ${p} platos iguales. ¿Cuántas van en cada plato?`,
  (t, p) => `Se reparten ${t} cromos entre ${p} personas por igual. ¿Cuántos recibe cada una?`,
]

export const GROUP_PROBLEMS: ((total: number, size: number) => string)[] = [
  (t, s) => `Con ${t} flores se hacen ramos de ${s}. ¿Cuántos ramos salen?`,
  (t, s) => `Hay ${t} huevos y en cada caja caben ${s}. ¿Cuántas cajas se llenan?`,
]

/** Un reparto exacto y pequeño, con divisor y cociente distintos. */
function shares(random: Random) {
  const plates = random.int(2, 5)
  let each = plates
  while (each === plates) each = random.int(2, 6)
  return { total: plates * each, plates, each }
}

function distinct(count: number, make: () => ReturnType<typeof shares>) {
  const found = new Map<string, ReturnType<typeof shares>>()
  while (found.size < count) {
    const value = make()
    found.set(`${value.total} ${value.plates}`, value)
  }
  return [...found.values()]
}

function term(random: Random, name: Term): SharingExercise {
  const { total: a, plates: b, each } = shares(random)
  return { kind: 'term', a, b, term: name, options: random.shuffle([a, b, each]) }
}

function expression(random: Random): SharingExercise {
  const { total, plates, each } = shares(random)
  const right = `${total} : ${plates} = ${each}`
  const options = random.shuffle([right, `${total} − ${plates} = ${total - plates}`, `${plates} × ${total} = ${plates * total}`])
  return { kind: 'expression', total, plates, options, answer: options.indexOf(right) }
}

/** Tres repartos con objetos, dos problemas de reparto, uno de grupos, dos términos, la relación y una escritura. */
export function sharingSeries(seed: number): SharingExercise[] {
  const random = createRandom(seed)
  const make = () => shares(random)
  const group = shares(random)
  const inverse = { a: random.int(2, 9), b: random.int(2, 9) }
  return random.shuffle<SharingExercise>([
    ...distinct(3, make).map(({ total, plates }): SharingExercise => ({ kind: 'share', total, plates })),
    ...distinct(2, make).map(
      ({ total, plates }, i): SharingExercise => ({ kind: 'each', template: i, total, plates }),
    ),
    { kind: 'groups', template: random.int(0, 1), total: group.total, size: group.each },
    ...random.shuffle(TERMS).slice(0, 2).map((name) => term(random, name)),
    { kind: 'inverse', a: inverse.a * inverse.b, b: inverse.b },
    expression(random),
  ])
}

export const SHARING_GUIDED: { exercise: SharingExercise; hint: string }[] = [
  {
    exercise: { kind: 'share', total: 12, plates: 3 },
    hint: 'Toca los platos para repartir uno a uno: primero uno en cada plato, y vuelve a empezar.',
  },
  {
    exercise: { kind: 'inverse', a: 20, b: 4 },
    hint: 'Busca en la tabla del 4: ¿4 por cuánto es 20?',
  },
]

export function sharingPrompt(e: SharingExercise): string {
  switch (e.kind) {
    case 'share':
      return `Reparte ${e.total} entre ${e.plates}`
    case 'each':
    case 'groups':
      return 'Resuelve el problema'
    case 'term':
      return `En ${e.a} : ${e.b} = ${e.a / e.b}, ¿cuál es el ${e.term}?`
    case 'inverse':
      return `¿Cuánto es ${e.a} : ${e.b}?`
    case 'expression':
      return '¿Qué división es este reparto?'
  }
}

export function sharingExpected(e: SharingExercise): SharingAnswer {
  switch (e.kind) {
    case 'share':
      return Array<number>(e.plates).fill(e.total / e.plates)
    case 'each':
      return e.total / e.plates
    case 'groups':
      return e.total / e.size
    case 'term':
      return { dividendo: e.a, divisor: e.b, cociente: e.a / e.b }[e.term]
    case 'inverse':
      return e.a / e.b
    case 'expression':
      return e.answer
  }
}

const TERM_FACTS: Record<Term, string> = {
  dividendo: 'El dividendo es lo que se reparte.',
  divisor: 'El divisor dice entre cuántos se reparte.',
  cociente: 'El cociente es lo que toca a cada uno.',
}

function hint(e: SharingExercise, answer: SharingAnswer): string {
  switch (e.kind) {
    case 'share': {
      const plates = answer as number[]
      return new Set(plates).size > 1
        ? 'Cada plato tiene que tener la misma cantidad.'
        : 'Todavía quedan cuadrados sin repartir.'
    }
    case 'each':
      return 'Reparte uno a uno hasta que no quede ninguno.'
    case 'groups':
      return `Haz grupos de ${e.size} y cuenta cuántos salen.`
    case 'term':
      return 'Piensa: qué se reparte, entre cuántos y cuánto toca.'
    case 'inverse':
      return `Busca en la tabla del ${e.b}.`
    case 'expression':
      return 'Primero va lo que se reparte, después entre cuántos y al final lo que toca.'
  }
}

export function sharingCheck(e: SharingExercise, answer: SharingAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(sharingExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function sharingSolve(e: SharingExercise): string[] {
  switch (e.kind) {
    case 'share':
    case 'each': {
      const each = e.total / e.plates
      return [`Al repartir ${e.total} entre ${e.plates}, tocan ${each} a cada uno.`, `${e.total} : ${e.plates} = ${each}.`]
    }
    case 'groups': {
      const groups = e.total / e.size
      return [`Con ${e.total} salen ${groups} grupos de ${e.size}.`, `${e.total} : ${e.size} = ${groups}.`]
    }
    case 'term':
      return [TERM_FACTS[e.term], `Aquí es el ${sharingExpected(e)}.`]
    case 'inverse': {
      const q = e.a / e.b
      return [`${e.b} × ${q} = ${e.a}.`, `Por eso ${e.a} : ${e.b} = ${q}.`]
    }
    case 'expression':
      return [`Se reparten ${e.total} entre ${e.plates}.`, `${e.options[e.answer]}.`]
  }
}
