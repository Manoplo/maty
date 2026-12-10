// Módulo 1 de 1.º, «Los números hasta el 9»: ejercicios, corrección y explicaciones.
import { THINGS, THING_NAMES, type Thing } from '../componentes/counters/counters.utils.ts'
import { numberToWords } from '../lib/format-number.ts'
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

export const ORDINALS = [
  'primero', 'segundo', 'tercero', 'cuarto', 'quinto',
  'sexto', 'séptimo', 'octavo', 'noveno', 'décimo',
]

export type Side = 'left' | 'right' | 'same'

export type FirstNumbersExercise =
  | { kind: 'count'; thing: Thing; n: number }
  | { kind: 'group'; thing: Thing; n: number; options: number[] }
  | { kind: 'word'; n: number }
  | { kind: 'neighbor'; n: number; offset: -1 | 1 }
  | { kind: 'extreme'; want: 'mayor' | 'menor'; options: number[] }
  | { kind: 'more'; thing: Thing; left: number; right: number }
  | { kind: 'order'; direction: 'up' | 'down'; numbers: number[] }
  | { kind: 'ordinal'; thing: Thing; position: number; length: number }

export type FirstNumbersKind = FirstNumbersExercise['kind']
export type FirstNumbersAnswer = number | Side | number[]

/** `count` números distintos entre `min` y 9, desordenados. */
const distinct = (random: Random, count: number, min: number) =>
  random.shuffle(Array.from({ length: 10 - min }, (_, i) => min + i)).slice(0, count)

const GENERATORS: {
  [K in FirstNumbersKind]: (random: Random) => Extract<FirstNumbersExercise, { kind: K }>
} = {
  count: (random) => ({ kind: 'count', thing: random.pick(THINGS), n: random.int(1, 9) }),
  group: (random) => {
    const options = distinct(random, 3, 1)
    return { kind: 'group', thing: random.pick(THINGS), n: random.pick(options), options }
  },
  word: (random) => ({ kind: 'word', n: random.int(0, 9) }),
  neighbor: (random) => {
    const offset = random.pick([-1, 1] as const)
    return { kind: 'neighbor', n: offset === 1 ? random.int(0, 8) : random.int(1, 9), offset }
  },
  extreme: (random) => ({
    kind: 'extreme',
    want: random.pick(['mayor', 'menor'] as const),
    options: distinct(random, 3, 0),
  }),
  more: (random) => {
    const left = random.int(1, 9)
    // Una de cada cuatro veces hay los mismos.
    let right = left
    if (random.int(1, 4) > 1) while (right === left) right = random.int(1, 9)
    return { kind: 'more', thing: random.pick(THINGS), left, right }
  },
  order: (random) => {
    const numbers = distinct(random, 4, 0)
    const direction = random.pick(['up', 'down'] as const)
    // Que no venga ya ordenado.
    const sorted = numbers.toSorted((a, b) => (direction === 'up' ? a - b : b - a))
    if (sorted.every((n, i) => n === numbers[i])) numbers.reverse()
    return { kind: 'order', direction, numbers }
  },
  ordinal: (random) => {
    const length = random.int(6, 10)
    return { kind: 'ordinal', thing: random.pick(THINGS), position: random.int(1, length), length }
  },
}

const KINDS = Object.keys(GENERATORS) as FirstNumbersKind[]

/** Un ejercicio de cada tipo y dos más de contar y de anterior o posterior. */
export function firstNumbersSeries(seed: number): FirstNumbersExercise[] {
  const random = createRandom(seed)
  const extra: FirstNumbersKind[] = ['count', 'neighbor']
  const seen = new Set<string>()
  return random
    .shuffle([...KINDS, ...extra])
    .slice(0, SERIES)
    .map((kind) => {
      let exercise: FirstNumbersExercise
      do exercise = GENERATORS[kind](random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    })
}

export const FIRST_NUMBERS_GUIDED: { exercise: FirstNumbersExercise; hint: string }[] = [
  {
    exercise: { kind: 'count', thing: 'fish', n: 6 },
    hint: 'Señala cada pez con el dedo y cuenta: uno, dos, tres…',
  },
  {
    exercise: { kind: 'neighbor', n: 7, offset: 1 },
    hint: 'Cuenta hasta 7 y di el que viene después.',
  },
]

const feminine = (thing: Thing) => THING_NAMES[thing].gender === 'f'

const ordinal = (position: number, thing: Thing) =>
  feminine(thing) ? `${ORDINALS[position - 1].slice(0, -1)}a` : ORDINALS[position - 1]

export function firstNumbersPrompt(e: FirstNumbersExercise): string {
  switch (e.kind) {
    case 'count':
      return `¿${feminine(e.thing) ? 'Cuántas' : 'Cuántos'} ${THING_NAMES[e.thing].many} hay?`
    case 'group':
      return `Toca el grupo que tiene ${e.n}`
    case 'word':
      return 'Toca este número'
    case 'neighbor':
      return `¿Qué número va ${e.offset === 1 ? 'después' : 'antes'} del ${e.n}?`
    case 'extreme':
      return `Toca el número ${e.want}`
    case 'more':
      return `¿Dónde hay más ${THING_NAMES[e.thing].many}?`
    case 'order':
      return e.direction === 'up' ? 'Ordena de menor a mayor' : 'Ordena de mayor a menor'
    case 'ordinal':
      return `Toca ${feminine(e.thing) ? 'la' : 'el'} ${ordinal(e.position, e.thing)}. Empieza por la izquierda.`
  }
}

export function firstNumbersExpected(e: FirstNumbersExercise): FirstNumbersAnswer {
  switch (e.kind) {
    case 'count':
    case 'group':
    case 'word':
      return e.n
    case 'neighbor':
      return e.n + e.offset
    case 'extreme':
      return e.want === 'mayor' ? Math.max(...e.options) : Math.min(...e.options)
    case 'more':
      return e.left === e.right ? 'same' : e.left > e.right ? 'left' : 'right'
    case 'order':
      return e.numbers.toSorted((a, b) => (e.direction === 'up' ? a - b : b - a))
    case 'ordinal':
      return e.position
  }
}

function hint(e: FirstNumbersExercise): string {
  switch (e.kind) {
    case 'count':
      return 'Cuenta otra vez, señalando uno a uno.'
    case 'group':
      return `Cuenta cada grupo y busca el que tiene ${e.n}.`
    case 'word':
      return 'Escucha cómo se llama y cuenta desde cero.'
    case 'neighbor':
      return e.offset === 1 ? 'Después es uno más.' : 'Antes es uno menos.'
    case 'extreme':
      return e.want === 'mayor'
        ? 'El mayor es el último que dices al contar.'
        : 'El menor es el primero que dices al contar.'
    case 'more':
      return 'Cuenta los dos grupos y compara.'
    case 'order':
      return e.direction === 'up' ? 'Empieza por el más pequeño.' : 'Empieza por el más grande.'
    case 'ordinal':
      return `Cuenta desde la izquierda: ${ordinal(1, e.thing)}, ${ordinal(2, e.thing)}…`
  }
}

export function firstNumbersCheck(e: FirstNumbersExercise, answer: FirstNumbersAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(firstNumbersExpected(e))
  return correct ? { correct } : { correct, hint: hint(e) }
}

const countTo = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(', ')

/** La solución explicada, frase a frase. */
export function firstNumbersSolve(e: FirstNumbersExercise): string[] {
  switch (e.kind) {
    case 'count':
      return [`Contamos: ${countTo(e.n)}.`, `Hay ${e.n}.`]
    case 'group':
      return [`El grupo bueno es el de ${e.n}: ${countTo(e.n)}.`]
    case 'word':
      return [`«${numberToWords(e.n)}» se escribe ${e.n}.`]
    case 'neighbor':
      return [`${e.offset === 1 ? 'Después' : 'Antes'} del ${e.n} va el ${e.n + e.offset}.`]
    case 'extreme':
      return [`El número ${e.want} es el ${firstNumbersExpected(e)}.`]
    case 'more': {
      if (e.left === e.right) return [`Hay ${e.left} en cada lado. Son iguales.`]
      const side = e.left > e.right ? 'la izquierda' : 'la derecha'
      return [`${Math.max(e.left, e.right)} es más que ${Math.min(e.left, e.right)}.`, `Hay más a ${side}.`]
    }
    case 'order':
      return [`Queda así: ${(firstNumbersExpected(e) as number[]).join(', ')}.`]
    case 'ordinal':
      return [`Contando desde la izquierda, es el número ${e.position} de la fila.`]
  }
}
