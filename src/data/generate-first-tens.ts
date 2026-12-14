// Módulo 3 de 1.º, «Los números hasta el 99»: ejercicios, corrección y explicaciones.
import { numberToWords } from '../lib/format-number.ts'
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

export type Place = 'decenas' | 'unidades'

export type FirstTensExercise =
  | { kind: 'build'; n: number }
  | { kind: 'rods'; n: number }
  | { kind: 'place'; n: number; place: Place; options: number[] }
  | { kind: 'compose'; n: number }
  | { kind: 'decompose'; n: number }
  | { kind: 'word'; n: number }
  | { kind: 'neighbor'; n: number; offset: -1 | 1 }
  | { kind: 'compare'; a: number; b: number; want: 'mayor' | 'menor' }
  | { kind: 'tens'; first: number; step: -10 | 10 }
  | { kind: 'parity'; parity: 'par' | 'impar'; options: number[] }
  | { kind: 'order'; direction: 'up' | 'down'; numbers: number[] }

export type FirstTensKind = FirstTensExercise['kind']
/** `build` responde con `[decenas, unidades]` y `order` con la lista; el resto, con un número. */
export type FirstTensAnswer = number | number[]

/** Dos cifras distintas y sin cero: se pregunta por una sola posición. */
const twoDigits = (random: Random) => {
  const tens = random.int(1, 9)
  let units = tens
  while (units === tens) units = random.int(1, 9)
  return tens * 10 + units
}

const distinct = (count: number, make: () => number) => {
  const found = new Set<number>()
  while (found.size < count) found.add(make())
  return [...found]
}

const GENERATORS: { [K in FirstTensKind]: (random: Random) => Extract<FirstTensExercise, { kind: K }> } = {
  build: (random) => ({ kind: 'build', n: random.int(0, 3) === 0 ? random.int(1, 9) * 10 : twoDigits(random) }),
  rods: (random) => ({ kind: 'rods', n: twoDigits(random) }),
  place: (random) => {
    const n = twoDigits(random)
    const tens = Math.floor(n / 10)
    const units = n % 10
    const place = random.pick(['decenas', 'unidades'] as const)
    let other = tens
    while (other === tens || other === units) other = random.int(0, 9)
    return { kind: 'place', n, place, options: random.shuffle([tens, units, other]) }
  },
  compose: (random) => ({ kind: 'compose', n: twoDigits(random) }),
  decompose: (random) => ({ kind: 'decompose', n: twoDigits(random) }),
  word: (random) => ({ kind: 'word', n: random.int(11, 99) }),
  neighbor: (random) => {
    const offset = random.pick([-1, 1] as const)
    // La mitad de las veces se cruza de una decena a otra (39 → 40).
    const edge = random.int(0, 1) === 1
    const n = edge ? (offset === 1 ? random.int(2, 9) * 10 - 1 : random.int(2, 9) * 10) : random.int(12, 98)
    return { kind: 'neighbor', n: n + offset >= 10 && n + offset <= 99 ? n : 50, offset }
  },
  compare: (random) => {
    const a = random.int(10, 99)
    let b = a
    // Unas veces comparten decena y decide la unidad; otras, la decena.
    if (random.int(0, 2) === 0) while (b === a) b = Math.floor(a / 10) * 10 + random.int(0, 9)
    else while (b === a) b = random.int(10, 99)
    return { kind: 'compare', a, b, want: random.pick(['mayor', 'menor'] as const) }
  },
  tens: (random) => {
    const step = random.pick([-10, 10] as const)
    return { kind: 'tens', step, first: step === 10 ? random.int(1, 6) * 10 : random.int(5, 9) * 10 }
  },
  parity: (random) => {
    const parity = random.pick(['par', 'impar'] as const)
    const wanted = parity === 'par' ? 0 : 1
    const make = (rest: number) => random.int(5, 49) * 2 + rest
    const [right, ...others] = [make(wanted), ...distinct(2, () => make(1 - wanted))]
    return { kind: 'parity', parity, options: random.shuffle([right, ...others]) }
  },
  order: (random) => {
    const direction = random.pick(['up', 'down'] as const)
    const numbers = distinct(4, () => random.int(10, 99))
    const sorted = numbers.toSorted((a, b) => (direction === 'up' ? a - b : b - a))
    if (sorted.every((n, i) => n === numbers[i])) numbers.reverse()
    return { kind: 'order', direction, numbers }
  },
}

const KINDS = Object.keys(GENERATORS) as FirstTensKind[]

/** Diez de los once tipos, sin repetir, y cada vez distinto el que se queda fuera. */
export function firstTensSeries(seed: number): FirstTensExercise[] {
  const random = createRandom(seed)
  return random.shuffle(KINDS).slice(0, SERIES).map((kind) => GENERATORS[kind](random))
}

export const FIRST_TENS_GUIDED: { exercise: FirstTensExercise; hint: string }[] = [
  {
    exercise: { kind: 'build', n: 35 },
    hint: 'El 3 es de las decenas y el 5, de las unidades. Pon 3 barras y 5 cubos.',
  },
  {
    exercise: { kind: 'compare', a: 47, b: 52, want: 'mayor' },
    hint: 'Mira primero las decenas: la que tiene más decenas es mayor.',
  },
]

const tensOf = (n: number) => Math.floor(n / 10)
const unitsOf = (n: number) => n % 10

export function firstTensPrompt(e: FirstTensExercise): string {
  switch (e.kind) {
    case 'build':
      return `Construye el ${e.n}`
    case 'rods':
    case 'compose':
    case 'decompose':
      return '¿Qué número es?'
    case 'place':
      return `¿Cuántas ${e.place} tiene el ${e.n}?`
    case 'word':
      return 'Escribe este número'
    case 'neighbor':
      return `¿Qué número va ${e.offset === 1 ? 'después' : 'antes'} del ${e.n}?`
    case 'compare':
      return `Toca el número ${e.want}`
    case 'tens':
      return '¿Qué número sigue?'
    case 'parity':
      return `Toca el número ${e.parity}`
    case 'order':
      return e.direction === 'up' ? 'Ordena de menor a mayor' : 'Ordena de mayor a menor'
  }
}

export function firstTensExpected(e: FirstTensExercise): FirstTensAnswer {
  switch (e.kind) {
    case 'build':
      return [tensOf(e.n), unitsOf(e.n)]
    case 'rods':
    case 'compose':
    case 'decompose':
    case 'word':
      return e.n
    case 'place':
      return e.place === 'decenas' ? tensOf(e.n) : unitsOf(e.n)
    case 'neighbor':
      return e.n + e.offset
    case 'compare':
      return e.want === 'mayor' ? Math.max(e.a, e.b) : Math.min(e.a, e.b)
    case 'tens':
      return e.first + 3 * e.step
    case 'parity':
      return e.options.find((n) => n % 2 === (e.parity === 'par' ? 0 : 1))!
    case 'order':
      return e.numbers.toSorted((a, b) => (e.direction === 'up' ? a - b : b - a))
  }
}

function hint(e: FirstTensExercise, answer: FirstTensAnswer): string {
  switch (e.kind) {
    case 'build': {
      const [tens, units] = answer as number[]
      return tens !== tensOf(e.n) ? 'Revisa las decenas: son las barras.' : unitsOf(e.n) !== units ? 'Revisa las unidades: son los cubos.' : ''
    }
    case 'rods':
      return 'Cada barra es una decena, o sea, diez. Los cubos sueltos son unidades.'
    case 'place':
      return 'La primera cifra son las decenas y la segunda, las unidades.'
    case 'compose':
      return 'Escribe primero las decenas y después las unidades.'
    case 'decompose':
      return 'Junta las decenas con las unidades.'
    case 'word':
      return 'Toca el altavoz y escucha cómo se dice.'
    case 'neighbor':
      return e.offset === 1 ? 'Después es uno más.' : 'Antes es uno menos.'
    case 'compare':
      return 'Mira primero las decenas. Si son iguales, mira las unidades.'
    case 'tens':
      return e.step === 10 ? 'Se cuenta de diez en diez, subiendo.' : 'Se cuenta de diez en diez, bajando.'
    case 'parity':
      return 'Los pares terminan en 0, 2, 4, 6 u 8.'
    case 'order':
      return e.direction === 'up' ? 'Empieza por el más pequeño.' : 'Empieza por el más grande.'
  }
}

export function firstTensCheck(e: FirstTensExercise, answer: FirstTensAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(firstTensExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function firstTensSolve(e: FirstTensExercise): string[] {
  switch (e.kind) {
    case 'build':
    case 'rods':
    case 'compose':
      return [`${e.n} tiene ${tensOf(e.n)} decenas y ${unitsOf(e.n)} unidades.`]
    case 'decompose':
      return [`${tensOf(e.n) * 10} + ${unitsOf(e.n)} = ${e.n}`]
    case 'place':
      return [`${e.n} tiene ${tensOf(e.n)} decenas y ${unitsOf(e.n)} unidades.`]
    case 'word':
      return [`«${numberToWords(e.n)}» se escribe ${e.n}.`]
    case 'neighbor':
      return [`${e.offset === 1 ? 'Después' : 'Antes'} del ${e.n} va el ${e.n + e.offset}.`]
    case 'compare': {
      if (tensOf(e.a) === tensOf(e.b)) return ['Tienen las mismas decenas, así que decide la unidad.', `El ${e.want} es el ${firstTensExpected(e)}.`]
      return [`Mira las decenas: ${tensOf(e.a)} y ${tensOf(e.b)}.`, `El ${e.want} es el ${firstTensExpected(e)}.`]
    }
    case 'tens':
      return [`De diez en diez: ${[0, 1, 2, 3].map((i) => e.first + i * e.step).join(', ')}.`]
    case 'parity': {
      const n = firstTensExpected(e) as number
      return [`El ${n} termina en ${unitsOf(n)}, así que es ${e.parity}.`]
    }
    case 'order':
      return [`Queda así: ${(firstTensExpected(e) as number[]).join(', ')}.`]
  }
}
