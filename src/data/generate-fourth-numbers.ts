// Módulo 1 de 4.º, «Números de cinco cifras»: ejercicios, corrección y explicaciones.
import { digitsOf, formatNumber as f, numberToWords, partsOf, PLACES_FIVE } from '../lib/format-number'
import { SERIES } from '../lib/module-session'
import { createRandom, type Random } from '../lib/random-seed'
import type { Sign } from './generate-numbers'

/** Los treinta primeros ordinales. */
export const ORDINALS_30 = [
  'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo',
  'undécimo', 'duodécimo', 'decimotercero', 'decimocuarto', 'decimoquinto', 'decimosexto', 'decimoséptimo',
  'decimoctavo', 'decimonoveno', 'vigésimo', 'vigesimoprimero', 'vigesimosegundo', 'vigesimotercero',
  'vigesimocuarto', 'vigesimoquinto', 'vigesimosexto', 'vigesimoséptimo', 'vigesimoctavo', 'vigesimonoveno',
  'trigésimo',
]

export type FourthNumbersExercise =
  | { kind: 'build'; n: number }
  | { kind: 'read'; n: number }
  | { kind: 'decompose'; n: number }
  | { kind: 'digit-value'; n: number; digit: number }
  | { kind: 'neighbor'; n: number; offset: -1 | 1 }
  | { kind: 'compare'; a: number; b: number }
  | { kind: 'order'; numbers: number[] }
  | { kind: 'round'; n: number; to: 10 | 100 | 1000 }
  | { kind: 'ordinal'; position: number; options: string[] }

export type FourthNumbersKind = FourthNumbersExercise['kind']
export type FourthNumbersAnswer = number | Sign | number[] | string

const PLACE_NAME = { 10: 'la decena', 100: 'la centena', 1000: 'el millar' }

/** Cinco cifras; a veces con un cero intermedio, que es donde más se falla. */
function fiveDigits(random: Random) {
  const digits = [random.int(1, 9), random.int(0, 9), random.int(0, 9), random.int(0, 9), random.int(0, 9)]
  if (random.int(1, 3) === 1) digits[random.int(1, 3)] = 0
  return Number(digits.join(''))
}

function distinct(count: number, make: () => number) {
  const found = new Set<number>()
  while (found.size < count) found.add(make())
  return [...found]
}

const GENERATORS: { [K in FourthNumbersKind]: (random: Random) => Extract<FourthNumbersExercise, { kind: K }> } = {
  build: (random) => ({ kind: 'build', n: fiveDigits(random) }),
  read: (random) => ({ kind: 'read', n: fiveDigits(random) }),
  decompose: (random) => ({ kind: 'decompose', n: fiveDigits(random) }),
  'digit-value': (random) => {
    // Cifras distintas y sin ceros: se pregunta por una sola posición.
    const digits = random.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5)
    return { kind: 'digit-value', n: Number(digits.join('')), digit: random.pick(digits) }
  },
  neighbor: (random) => {
    const offset = random.pick([-1, 1] as const)
    // La mitad de las veces el cambio arrastra varias cifras (40.000 → 39.999).
    const round = random.int(0, 1) ? random.int(11, 98) * 1000 : random.int(101, 998) * 100
    const n = random.int(0, 1) ? (offset === 1 ? round - 1 : round) : random.int(10_001, 99_998)
    return { kind: 'neighbor', n, offset }
  },
  compare: (random) => {
    const a = fiveDigits(random)
    if (random.int(1, 8) === 1) return { kind: 'compare', a, b: a }
    // Comparten las primeras cifras para obligar a mirar más allá de las decenas de millar.
    const place = random.pick([10_000, 1000, 100, 10])
    const head = a - (a % place)
    let b = a
    while (b === a) b = head + random.int(0, place - 1)
    return { kind: 'compare', a, b }
  },
  order: (random) => {
    const base = random.int(1, 9) * 10_000
    return { kind: 'order', numbers: distinct(4, () => base + random.int(0, 9999)) }
  },
  round: (random) => {
    const to = random.pick([10, 100, 1000] as const)
    let n = 0
    // Hasta 94.999 para que el redondeo nunca pase de 99.999.
    while (n % to === 0) n = random.int(10_001, 94_999)
    return { kind: 'round', n, to }
  },
  ordinal: (random) => {
    const position = random.int(11, 30)
    // Las confusiones típicas: el ordinal de al lado y el de las decenas.
    const near = [position - 1, position + 1, position - 10, position - 2].filter((p) => p >= 1 && p <= 30)
    const options = random.shuffle([position, ...random.shuffle(near).slice(0, 3)]).map((p) => ORDINALS_30[p - 1])
    return { kind: 'ordinal', position, options }
  },
}

const KINDS = Object.keys(GENERATORS) as FourthNumbersKind[]

/** Un ejercicio de cada tipo, más uno extra de los que piden escribir o construir. */
export function fourthNumbersSeries(seed: number): FourthNumbersExercise[] {
  const random = createRandom(seed)
  const extra: FourthNumbersKind[] = Array.from({ length: SERIES - KINDS.length }, () =>
    random.pick(['build', 'read', 'round', 'compare'] as const),
  )
  const seen = new Set<string>()
  return random.shuffle([...KINDS, ...extra]).map((kind) => {
    let exercise: FourthNumbersExercise
    do exercise = GENERATORS[kind](random)
    while (seen.has(JSON.stringify(exercise)))
    seen.add(JSON.stringify(exercise))
    return exercise
  })
}

export const FOURTH_NUMBERS_GUIDED: { exercise: FourthNumbersExercise; hint: string }[] = [
  {
    exercise: { kind: 'build', n: 24_315 },
    hint: 'Vamos juntos. Empieza por las decenas de millar: pon 2. Después sigue hacia la derecha.',
  },
  {
    exercise: { kind: 'compare', a: 45_632, b: 45_623 },
    hint: 'Mira cifra a cifra desde la izquierda hasta encontrar una distinta.',
  },
]

export function fourthNumbersPrompt(e: FourthNumbersExercise): string {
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
    case 'compare':
      return '¿Qué signo va en medio?'
    case 'order':
      return 'Ordena de menor a mayor'
    case 'round':
      return `Redondea ${f(e.n)} a ${PLACE_NAME[e.to]}`
    case 'ordinal':
      return `¿Cómo se lee ${e.position}.º?`
  }
}

export function fourthNumbersExpected(e: FourthNumbersExercise): FourthNumbersAnswer {
  switch (e.kind) {
    case 'build':
    case 'read':
    case 'decompose':
      return e.n
    case 'digit-value':
      return e.digit * 10 ** (4 - digitsOf(e.n, 5).indexOf(e.digit))
    case 'neighbor':
      return e.n + e.offset
    case 'compare':
      return e.a === e.b ? '=' : e.a > e.b ? '>' : '<'
    case 'order':
      return e.numbers.toSorted((a, b) => a - b)
    case 'round':
      return Math.round(e.n / e.to) * e.to
    case 'ordinal':
      return ORDINALS_30[e.position - 1]
  }
}

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : items[0]

/** Dice dónde está el error sin dar la solución. */
function placeHint(expected: number, answer: number) {
  if (String(answer).length !== String(expected).length) return 'Cuenta las cifras: faltan o sobran.'
  const right = digitsOf(expected, 5)
  const wrong = digitsOf(answer, 5).flatMap((digit, i) =>
    digit === right[i] ? [] : [`${i === 1 || i === 0 ? 'los' : 'las'} ${PLACES_FIVE[i]}`],
  )
  return `Casi. Revisa ${list(wrong)}.`
}

function hint(e: FourthNumbersExercise, answer: FourthNumbersAnswer): string {
  switch (e.kind) {
    case 'build':
    case 'read':
    case 'decompose':
      return placeHint(e.n, answer as number)
    case 'digit-value':
      return `Mira en qué posición está el ${e.digit}.`
    case 'neighbor':
      return e.offset === 1 ? 'El posterior es uno más.' : 'El anterior es uno menos.'
    case 'compare':
      return 'Compara cifra a cifra empezando por las decenas de millar.'
    case 'order': {
      const expected = fourthNumbersExpected(e) as number[]
      const first = (answer as number[]).findIndex((n, i) => n !== expected[i])
      return `Revisa a partir del puesto ${first + 1}.`
    }
    case 'round':
      return `Mira la cifra que va justo después de ${PLACE_NAME[e.to]}. ¿Es 5 o más?`
    case 'ordinal':
      return 'Del 11.º al 19.º empiezan por «decimo»; del 21.º al 29.º, por «vigesimo».'
  }
}

export function fourthNumbersCheck(e: FourthNumbersExercise, answer: FourthNumbersAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(fourthNumbersExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

const describePlaces = (n: number) => list(digitsOf(n, 5).map((digit, i) => `${digit} ${PLACES_FIVE[i]}`))

/** La solución explicada, frase a frase. */
export function fourthNumbersSolve(e: FourthNumbersExercise): string[] {
  switch (e.kind) {
    case 'build':
      return [`${f(e.n)} tiene ${describePlaces(e.n)}.`]
    case 'read':
      return [`«${numberToWords(e.n)}» es ${f(e.n)}.`, `Tiene ${describePlaces(e.n)}.`]
    case 'decompose':
      return [`${partsOf(e.n, 5).map(f).join(' + ')} = ${f(e.n)}`, 'Donde no hay ninguna, se escribe un 0.']
    case 'digit-value': {
      const place = PLACES_FIVE[digitsOf(e.n, 5).indexOf(e.digit)]
      return [
        `El ${e.digit} está en las posiciones de ${place}.`,
        `Por eso vale ${f(fourthNumbersExpected(e) as number)}.`,
      ]
    }
    case 'neighbor':
      return [`Uno ${e.offset === 1 ? 'más' : 'menos'} que ${f(e.n)} es ${f(e.n + e.offset)}.`]
    case 'compare': {
      if (e.a === e.b) return [`Todas las cifras son iguales: ${f(e.a)} = ${f(e.b)}.`]
      const a = digitsOf(e.a, 5)
      const b = digitsOf(e.b, 5)
      const i = a.findIndex((digit, place) => digit !== b[place])
      return [
        `La primera diferencia está en las posiciones de ${PLACES_FIVE[i]}: ${a[i]} y ${b[i]}.`,
        `Por eso ${f(e.a)} ${fourthNumbersExpected(e)} ${f(e.b)}.`,
      ]
    }
    case 'order':
      return [(fourthNumbersExpected(e) as number[]).map(f).join(' < ')]
    case 'round': {
      const low = Math.floor(e.n / e.to) * e.to
      const next = Math.floor((e.n % e.to) / (e.to / 10))
      return [
        `${f(e.n)} está entre ${f(low)} y ${f(low + e.to)}.`,
        `La cifra siguiente es ${next}: ${next >= 5 ? 'es 5 o más, así que sube' : 'es menor que 5, así que baja'}.`,
        `Se redondea a ${f(fourthNumbersExpected(e) as number)}.`,
      ]
    }
    case 'ordinal':
      return [`${e.position}.º se lee «${ORDINALS_30[e.position - 1]}».`]
  }
}
