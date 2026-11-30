// Módulo 1 de 3.º, «Números hasta el 9.999»: ejercicios, corrección y explicaciones.
import { digitsOf, formatNumber as f, numberToWords, partsOf, PLACES } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { SERIES } from '../lib/module-session'

export type Sign = '<' | '>' | '='
export type Parity = 'par' | 'impar'

export type NumbersExercise =
  | { kind: 'build'; n: number }
  | { kind: 'read'; n: number }
  | { kind: 'decompose'; n: number }
  | { kind: 'digit-value'; n: number; digit: number }
  | { kind: 'neighbor'; n: number; offset: -1 | 1 }
  | { kind: 'parity'; parity: Parity; options: number[] }
  | { kind: 'compare'; a: number; b: number }
  | { kind: 'order'; numbers: number[] }
  | { kind: 'round'; n: number; to: 10 | 100 | 1000 }

export type NumbersKind = NumbersExercise['kind']
export type NumbersAnswer = number | Sign | number[]

const PLACE_NAME = { 10: 'la decena', 100: 'la centena', 1000: 'el millar' }

/** Cuatro cifras; a veces con un cero intermedio, que es donde más se falla. */
function fourDigits(random: Random) {
  const digits = [random.int(1, 9), random.int(0, 9), random.int(0, 9), random.int(0, 9)]
  if (random.int(1, 3) === 1) digits[random.int(1, 2)] = 0
  return Number(digits.join(''))
}

function distinct(count: number, make: () => number) {
  const found = new Set<number>()
  while (found.size < count) found.add(make())
  return [...found]
}

const GENERATORS: { [K in NumbersKind]: (random: Random) => Extract<NumbersExercise, { kind: K }> } = {
  build: (random) => ({ kind: 'build', n: fourDigits(random) }),
  read: (random) => ({ kind: 'read', n: fourDigits(random) }),
  decompose: (random) => ({ kind: 'decompose', n: fourDigits(random) }),
  'digit-value': (random) => {
    // Cifras distintas y sin ceros: se pregunta por una sola posición.
    const digits = random.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4)
    return { kind: 'digit-value', n: Number(digits.join('')), digit: random.pick(digits) }
  },
  neighbor: (random) => {
    const offset = random.pick([-1, 1] as const)
    // La mitad de las veces el cambio arrastra varias cifras (4.000 → 3.999).
    const round = random.int(11, 98) * 100
    const n = random.int(0, 1) ? (offset === 1 ? round - 1 : round) : random.int(1001, 9998)
    return { kind: 'neighbor', n, offset }
  },
  parity: (random) => {
    const parity = random.pick(['par', 'impar'] as const)
    const wanted = parity === 'par' ? 0 : 1
    const make = (rest: number) => random.int(100, 998) * 10 + random.int(0, 4) * 2 + rest
    const others = distinct(3, () => make(1 - wanted))
    return { kind: 'parity', parity, options: random.shuffle([make(wanted), ...others]) }
  },
  compare: (random) => {
    const a = fourDigits(random)
    if (random.int(1, 8) === 1) return { kind: 'compare', a, b: a }
    // Comparten las primeras cifras para obligar a mirar más allá de los millares.
    const place = random.pick([1000, 100, 10])
    const head = a - (a % place)
    let b = a
    while (b === a) b = head + random.int(0, place - 1)
    return { kind: 'compare', a, b }
  },
  order: (random) => {
    const thousands = random.int(1, 9) * 1000
    return { kind: 'order', numbers: distinct(4, () => thousands + random.int(0, 999)) }
  },
  round: (random) => {
    const to = random.pick([10, 100, 1000] as const)
    let n = 0
    // Hasta 9.499 para que el redondeo nunca pase de 9.999.
    while (n % to === 0) n = random.int(1001, 9499)
    return { kind: 'round', n, to }
  },
}

const KINDS = Object.keys(GENERATORS) as NumbersKind[]

/** Un ejercicio de cada tipo, más uno extra de los que piden escribir o construir. */
export function numbersSeries(seed: number): NumbersExercise[] {
  const random = createRandom(seed)
  const extra: NumbersKind[] = Array.from({ length: SERIES - KINDS.length }, () =>
    random.pick(['build', 'read', 'round'] as const),
  )
  const seen = new Set<string>()
  return random.shuffle([...KINDS, ...extra]).map((kind) => {
    let exercise: NumbersExercise
    do exercise = GENERATORS[kind](random)
    while (seen.has(JSON.stringify(exercise)))
    seen.add(JSON.stringify(exercise))
    return exercise
  })
}

export const NUMBERS_GUIDED: { exercise: NumbersExercise; hint: string }[] = [
  {
    exercise: { kind: 'build', n: 2314 },
    hint: 'Vamos juntos. Empieza por los millares: pon 2. Después sigue hacia la derecha.',
  },
  {
    exercise: { kind: 'compare', a: 4532, b: 4523 },
    hint: 'Mira cifra a cifra desde la izquierda hasta encontrar una distinta.',
  },
]

export function numbersPrompt(e: NumbersExercise): string {
  switch (e.kind) {
    case 'build':
      return `Construye el número ${f(e.n)}`
    case 'read':
      return 'Escribe este número con cifras'
    case 'decompose':
      return '¿Qué número es?'
    case 'digit-value':
      return `¿Cuánto vale el ${e.digit} en ${f(e.n)}?`
    case 'neighbor':
      return `¿Cuál es el número ${e.offset === 1 ? 'posterior' : 'anterior'} a ${f(e.n)}?`
    case 'parity':
      return `Toca el número ${e.parity}`
    case 'compare':
      return '¿Qué signo va en medio?'
    case 'order':
      return 'Ordena de menor a mayor'
    case 'round':
      return `Redondea ${f(e.n)} a ${PLACE_NAME[e.to]}`
  }
}

export function numbersExpected(e: NumbersExercise): NumbersAnswer {
  switch (e.kind) {
    case 'build':
    case 'read':
    case 'decompose':
      return e.n
    case 'digit-value':
      return e.digit * 10 ** (3 - digitsOf(e.n).indexOf(e.digit))
    case 'neighbor':
      return e.n + e.offset
    case 'parity':
      return e.options.find((n) => n % 2 === (e.parity === 'par' ? 0 : 1))!
    case 'compare':
      return e.a === e.b ? '=' : e.a > e.b ? '>' : '<'
    case 'order':
      return e.numbers.toSorted((a, b) => a - b)
    case 'round':
      return Math.round(e.n / e.to) * e.to
  }
}

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : items[0]

/** Dice dónde está el error sin dar la solución. */
function placeHint(expected: number, answer: number) {
  if (String(answer).length !== String(expected).length) return 'Cuenta las cifras: faltan o sobran.'
  const right = digitsOf(expected)
  const wrong = digitsOf(answer).flatMap((digit, i) =>
    digit === right[i] ? [] : [`${i === 0 ? 'los' : 'las'} ${PLACES[i]}`],
  )
  return `Casi. Revisa ${list(wrong)}.`
}

function hint(e: NumbersExercise, answer: NumbersAnswer): string {
  switch (e.kind) {
    case 'build':
    case 'read':
    case 'decompose':
      return placeHint(e.n, answer as number)
    case 'digit-value':
      return `Mira en qué posición está el ${e.digit}.`
    case 'neighbor':
      return e.offset === 1 ? 'El posterior es uno más.' : 'El anterior es uno menos.'
    case 'parity':
      return 'Mira la última cifra. Los pares terminan en 0, 2, 4, 6 u 8.'
    case 'compare':
      return 'Compara cifra a cifra empezando por los millares.'
    case 'order': {
      const expected = numbersExpected(e) as number[]
      const first = (answer as number[]).findIndex((n, i) => n !== expected[i])
      return `Revisa a partir del puesto ${first + 1}.`
    }
    case 'round':
      return `Mira la cifra que va justo después de ${PLACE_NAME[e.to]}. ¿Es 5 o más?`
  }
}

export function numbersCheck(e: NumbersExercise, answer: NumbersAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(numbersExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

const describePlaces = (n: number) => list(digitsOf(n).map((digit, i) => `${digit} ${PLACES[i]}`))

/** La solución explicada, frase a frase. */
export function numbersSolve(e: NumbersExercise): string[] {
  switch (e.kind) {
    case 'build':
      return [`${f(e.n)} tiene ${describePlaces(e.n)}.`]
    case 'read':
      return [`«${numberToWords(e.n)}» es ${f(e.n)}.`, `Tiene ${describePlaces(e.n)}.`]
    case 'decompose':
      return [`${partsOf(e.n).map(f).join(' + ')} = ${f(e.n)}`, 'Donde no hay ninguna, se escribe un 0.']
    case 'digit-value': {
      const place = PLACES[digitsOf(e.n).indexOf(e.digit)]
      return [`El ${e.digit} está en las posiciones de ${place}.`, `Por eso vale ${f(numbersExpected(e) as number)}.`]
    }
    case 'neighbor':
      return [`Uno ${e.offset === 1 ? 'más' : 'menos'} que ${f(e.n)} es ${f(e.n + e.offset)}.`]
    case 'parity': {
      const n = numbersExpected(e) as number
      return [`${f(n)} termina en ${n % 10}, así que es ${e.parity}.`]
    }
    case 'compare': {
      if (e.a === e.b) return [`Todas las cifras son iguales: ${f(e.a)} = ${f(e.b)}.`]
      const a = digitsOf(e.a)
      const b = digitsOf(e.b)
      const i = a.findIndex((digit, place) => digit !== b[place])
      return [
        `La primera diferencia está en las posiciones de ${PLACES[i]}: ${a[i]} y ${b[i]}.`,
        `Por eso ${f(e.a)} ${numbersExpected(e)} ${f(e.b)}.`,
      ]
    }
    case 'order':
      return [(numbersExpected(e) as number[]).map(f).join(' < ')]
    case 'round': {
      const low = Math.floor(e.n / e.to) * e.to
      const next = Math.floor((e.n % e.to) / (e.to / 10))
      return [
        `${f(e.n)} está entre ${f(low)} y ${f(low + e.to)}.`,
        `La cifra siguiente es ${next}: ${next >= 5 ? 'es 5 o más, así que sube' : 'es menor que 5, así que baja'}.`,
        `Se redondea a ${f(numbersExpected(e) as number)}.`,
      ]
    }
  }
}
