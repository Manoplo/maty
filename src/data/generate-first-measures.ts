// Módulo 6 de 1.º, «Medir y comparar»: ejercicios, corrección y explicaciones.
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

export type Part = 'whole' | 'half'

export type FirstMeasuresExercise =
  | { kind: 'size'; want: 'grande' | 'mediano' | 'pequeño'; sizes: number[] }
  | { kind: 'long'; want: 'larga' | 'corta'; lengths: number[] }
  | { kind: 'wide'; want: 'ancho' | 'estrecho'; widths: number[] }
  | { kind: 'half'; cuts: number[] }
  | { kind: 'part'; painted: 50 | 100 }
  | { kind: 'measure'; n: number }
  | { kind: 'compare'; names: [string, string]; a: number; b: number }
  | { kind: 'fill'; want: 'más' | 'menos'; levels: number[] }
  | { kind: 'pour'; n: number }
  | { kind: 'weight'; want: 'más' | 'menos'; items: [number, number] }

export type FirstMeasuresKind = FirstMeasuresExercise['kind']
/** La posición de lo que se toca, qué parte está pintada o un número. */
export type FirstMeasuresAnswer = number | Part

/** De lo más ligero a lo más pesado. */
export const OBJECTS = ['La pluma', 'La cereza', 'La manzana', 'La sandía', 'La mochila', 'El coche']

const PAIRS: [string, string][] = [
  ['La mesa', 'La silla'],
  ['El sofá', 'La lámpara'],
  ['La puerta', 'La ventana'],
  ['La cama', 'La mesilla'],
]

export const SIZES = { pequeño: 1, mediano: 2, grande: 3 }

/** `count` números distintos entre `min` y `max`, desordenados. */
const distinct = (random: Random, count: number, min: number, max: number) =>
  random.shuffle(Array.from({ length: max - min + 1 }, (_, i) => min + i)).slice(0, count)

const GENERATORS: { [K in FirstMeasuresKind]: (random: Random) => Extract<FirstMeasuresExercise, { kind: K }> } = {
  size: (random) => ({
    kind: 'size',
    want: random.pick(['grande', 'mediano', 'pequeño'] as const),
    sizes: random.shuffle([1, 2, 3]),
  }),
  long: (random) => ({ kind: 'long', want: random.pick(['larga', 'corta'] as const), lengths: distinct(random, 3, 2, 9) }),
  wide: (random) => ({ kind: 'wide', want: random.pick(['ancho', 'estrecho'] as const), widths: distinct(random, 3, 2, 9) }),
  half: (random) => ({ kind: 'half', cuts: random.shuffle([50, ...random.shuffle([20, 30, 70, 80]).slice(0, 2)]) }),
  part: (random) => ({ kind: 'part', painted: random.pick([50, 100] as const) }),
  measure: (random) => ({ kind: 'measure', n: random.int(2, 9) }),
  compare: (random) => {
    const [a, b] = distinct(random, 2, 2, 9)
    return { kind: 'compare', names: random.pick(PAIRS), a, b }
  },
  fill: (random) => ({ kind: 'fill', want: random.pick(['más', 'menos'] as const), levels: distinct(random, 3, 1, 9) }),
  pour: (random) => ({ kind: 'pour', n: random.int(2, 9) }),
  weight: (random) => {
    const first = random.int(0, OBJECTS.length - 1)
    const options = OBJECTS.flatMap((_, i) => (Math.abs(i - first) >= 2 ? [i] : []))
    return { kind: 'weight', want: random.pick(['más', 'menos'] as const), items: [first, random.pick(options)] }
  },
}

const KINDS = Object.keys(GENERATORS) as FirstMeasuresKind[]

/** Un ejercicio de cada tipo, en otro orden cada vez. */
export function firstMeasuresSeries(seed: number): FirstMeasuresExercise[] {
  const random = createRandom(seed)
  return random.shuffle(KINDS).slice(0, SERIES).map((kind) => GENERATORS[kind](random))
}

export const FIRST_MEASURES_GUIDED: { exercise: FirstMeasuresExercise; hint: string }[] = [
  {
    exercise: { kind: 'size', want: 'grande', sizes: [2, 3, 1] },
    hint: 'El grande es el que ocupa más sitio.',
  },
  {
    exercise: { kind: 'measure', n: 5 },
    hint: 'Cuenta los cubos que tapa la cinta, empezando en el cero.',
  },
]

const biggest = (values: number[]) => values.indexOf(Math.max(...values))
const smallest = (values: number[]) => values.indexOf(Math.min(...values))
const pick = (want: string, values: number[]) =>
  want === 'corta' || want === 'estrecho' || want === 'menos' || want === 'pequeño' ? smallest(values) : biggest(values)

export function firstMeasuresPrompt(e: FirstMeasuresExercise): string {
  switch (e.kind) {
    case 'size':
      return `Toca el pez ${e.want}`
    case 'long':
      return `Toca la cinta más ${e.want}`
    case 'wide':
      return `Toca el rectángulo más ${e.want}`
    case 'half':
      return 'Toca el cuadrado partido por la mitad'
    case 'part':
      return '¿Cuánto está pintado?'
    case 'measure':
      return '¿Cuántos cubos mide la cinta?'
    case 'compare':
      return 'Resuelve el problema'
    case 'fill':
      return `Toca el vaso que tiene ${e.want} agua`
    case 'pour':
      return '¿Cuántos vasos caben en la jarra?'
    case 'weight':
      return `¿Qué pesa ${e.want}?`
  }
}

export function firstMeasuresExpected(e: FirstMeasuresExercise): FirstMeasuresAnswer {
  switch (e.kind) {
    case 'size':
      return e.sizes.indexOf(SIZES[e.want])
    case 'long':
      return pick(e.want, e.lengths)
    case 'wide':
      return pick(e.want, e.widths)
    case 'half':
      return e.cuts.indexOf(50)
    case 'part':
      return e.painted === 100 ? 'whole' : 'half'
    case 'measure':
    case 'pour':
      return e.n
    case 'compare':
      return e.a > e.b ? 0 : 1
    case 'fill':
      return pick(e.want, e.levels)
    case 'weight':
      return pick(e.want, e.items)
  }
}

export function compareText(e: Extract<FirstMeasuresExercise, { kind: 'compare' }>) {
  const [first, second] = e.names
  return `${first} mide ${e.a} palmos. ${second} mide ${e.b} palmos. ¿Cuál mide más?`
}

function hint(e: FirstMeasuresExercise): string {
  switch (e.kind) {
    case 'size':
      return 'Mira cuál ocupa más sitio y cuál menos. El mediano está en medio.'
    case 'long':
      return 'Mira dónde acaba cada cinta, empezando desde la izquierda.'
    case 'wide':
      return 'Mira cuál ocupa más hacia los lados.'
    case 'half':
      return 'La mitad son dos partes iguales: la raya tiene que estar en medio.'
    case 'part':
      return 'Si está pintado todo, es el entero. Si solo una parte, es la mitad.'
    case 'measure':
      return 'Cuenta los cubos que tapa la cinta, uno a uno.'
    case 'compare':
      return 'Mira cuál es el número mayor.'
    case 'fill':
      return 'Mira hasta dónde llega el agua.'
    case 'pour':
      return 'Cuenta los vasos, uno a uno.'
    case 'weight':
      return 'Piensa en lo que pesa cada cosa si la cogieras con la mano.'
  }
}

export function firstMeasuresCheck(e: FirstMeasuresExercise, answer: FirstMeasuresAnswer) {
  const correct = answer === firstMeasuresExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function firstMeasuresSolve(e: FirstMeasuresExercise): string[] {
  switch (e.kind) {
    case 'size':
      return [`El pez ${e.want} es el ${(firstMeasuresExpected(e) as number) + 1}.º, contando desde la izquierda.`]
    case 'long':
    case 'wide':
    case 'fill': {
      const name = { long: 'la cinta', wide: 'el rectángulo', fill: 'el vaso' }[e.kind]
      return [`Es ${name} número ${(firstMeasuresExpected(e) as number) + 1}, contando desde la izquierda.`]
    }
    case 'half':
      return ['La mitad son dos partes iguales.', 'Es el que tiene la raya en medio.']
    case 'part':
      return [e.painted === 100 ? 'Está todo pintado: es el entero.' : 'Está pintada una de las dos partes iguales: es la mitad.']
    case 'measure':
      return [`La cinta tapa ${e.n} cubos.`]
    case 'pour':
      return [`Se llena con ${e.n} vasos.`]
    case 'compare': {
      const winner = e.a > e.b ? 0 : 1
      return [`${Math.max(e.a, e.b)} es más que ${Math.min(e.a, e.b)}.`, `${e.names[winner]} mide más.`]
    }
    case 'weight': {
      const chosen = firstMeasuresExpected(e) as number
      return [`${OBJECTS[e.items[chosen]]} pesa ${e.want}.`]
    }
  }
}
