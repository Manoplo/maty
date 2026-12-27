// Módulo 13 de 3.º, «Mitades y fracciones»: ejercicios, corrección y explicaciones.
import { numberToWords } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'

export const DENOMINATORS = [2, 3, 4, 5]

export interface Fraction {
  top: number
  bottom: number
}

const PARTS: Record<number, [string, string]> = {
  2: ['medio', 'medios'],
  3: ['tercio', 'tercios'],
  4: ['cuarto', 'cuartos'],
  5: ['quinto', 'quintos'],
  6: ['sexto', 'sextos'],
  7: ['séptimo', 'séptimos'],
  8: ['octavo', 'octavos'],
  9: ['noveno', 'novenos'],
  10: ['décimo', 'décimos'],
  100: ['centésimo', 'centésimos'],
}
const count = (top: number) => (top === 1 ? 'un' : numberToWords(top))
/** La parte de una cantidad: «la mitad de 12», «un tercio de 15». */
const SHARE: Record<number, string> = { 2: 'la mitad', 3: 'un tercio', 4: 'un cuarto', 5: 'un quinto' }

export const fractionKey = ({ top, bottom }: Fraction) => `${top}/${bottom}`
export const fractionOf = (key: string): Fraction => {
  const [top, bottom] = key.split('/').map(Number)
  return { top, bottom }
}
/** «tres cuartos»; si el denominador no tiene nombre, «treinta y cinco sobre cien». */
export const fractionWords = ({ top, bottom }: Fraction) =>
  PARTS[bottom] ? `${count(top)} ${PARTS[bottom][top === 1 ? 0 : 1]}` : `${numberToWords(top)} sobre ${numberToWords(bottom)}`
const valueOf = ({ top, bottom }: Fraction) => top / bottom

/** Las fracciones menores que la unidad que se ven en el módulo. */
export const PROPER: Fraction[] = DENOMINATORS.flatMap((bottom) =>
  Array.from({ length: bottom - 1 }, (_, i) => ({ top: i + 1, bottom })),
)

export type FractionsExercise =
  /** Mirar la pizza y elegir la fracción pintada. */
  | { kind: 'read'; fraction: Fraction; options: string[] }
  /** Pintar en la pizza la fracción que se pide. */
  | { kind: 'paint'; fraction: Fraction }
  /** Cuánto falta para la pizza entera. */
  | { kind: 'missing'; fraction: Fraction; options: string[] }
  | { kind: 'words'; fraction: Fraction; options: string[] }
  | { kind: 'compare'; first: Fraction; second: Fraction }
  | { kind: 'of'; fraction: Fraction; total: number }
  | { kind: 'problem'; template: 'eat' | 'left'; fraction: Fraction; total: number }

/** Cuántos trozos se pintan, una fracción como `3/4` o una cantidad. */
export type FractionsAnswer = string | number

/**
 * La buena y otras tres de distinto valor, empezando por las que se confunden:
 * lo que falta, y el mismo número de trozos de una pizza partida de otra forma.
 */
function choices(random: Random, answer: Fraction) {
  const { top, bottom } = answer
  const confusing = [
    { top: bottom - top, bottom },
    { top, bottom: bottom + 1 },
    { top, bottom: bottom - 1 },
  ]
  const picked = [answer]
  for (const f of [...confusing, ...random.shuffle(PROPER)]) {
    const valid = PROPER.some((p) => fractionKey(p) === fractionKey(f))
    if (valid && picked.length < 4 && picked.every((p) => valueOf(p) !== valueOf(f))) picked.push(f)
  }
  return random.shuffle(picked.map(fractionKey))
}

/** Dos cantidades de trozos de pizzas partidas igual. */
function sameParts(random: Random): FractionsExercise {
  const bottom = random.int(3, 5)
  const [a, b] = random.shuffle(Array.from({ length: bottom - 1 }, (_, i) => i + 1))
  return { kind: 'compare', first: { top: a, bottom }, second: { top: b, bottom } }
}

/** Un solo trozo de dos pizzas partidas de distinta forma. */
function onePart(random: Random): FractionsExercise {
  const [a, b] = random.shuffle(DENOMINATORS)
  return { kind: 'compare', first: { top: 1, bottom: a }, second: { top: 1, bottom: b } }
}

const quantity = (random: Random, bottom: number, top = 1) => ({
  fraction: { top, bottom },
  total: bottom * random.int(2, 9),
})

function problem(random: Random): FractionsExercise {
  const bottom = random.int(2, 5)
  return { kind: 'problem', template: random.pick(['eat', 'left'] as const), ...quantity(random, bottom) }
}

/** Leer, pintar y completar la pizza, una en palabras, dos comparaciones, tres cantidades y un problema. */
export function fractionsSeries(seed: number): FractionsExercise[] {
  const random = createRandom(seed)
  const [first, second, third, fourth] = random.shuffle(PROPER)
  const many = random.int(3, 5)
  const other = random.int(3, 5)
  return random.shuffle<FractionsExercise>([
    { kind: 'read', fraction: first, options: choices(random, first) },
    { kind: 'paint', fraction: second },
    { kind: 'missing', fraction: third, options: choices(random, missingOf(third)) },
    { kind: 'words', fraction: fourth, options: choices(random, fourth) },
    sameParts(random),
    onePart(random),
    { kind: 'of', ...quantity(random, 2) },
    { kind: 'of', ...quantity(random, other) },
    { kind: 'of', ...quantity(random, many, random.int(2, many - 1)) },
    problem(random),
  ])
}

export const FRACTIONS_GUIDED: { exercise: FractionsExercise; hint: string }[] = [
  {
    exercise: { kind: 'read', fraction: { top: 3, bottom: 4 }, options: ['1/4', '3/4', '3/5', '2/3'] },
    hint: 'Cuenta primero en cuántos trozos iguales está partida: va abajo. Luego cuenta los pintados: van arriba.',
  },
  {
    exercise: { kind: 'of', fraction: { top: 1, bottom: 3 }, total: 12 },
    hint: 'Un tercio es una de tres partes iguales: reparte 12 entre 3.',
  },
]

const biggest = (a: Fraction, b: Fraction) => (valueOf(a) > valueOf(b) ? a : b)
function missingOf({ top, bottom }: Fraction): Fraction {
  return { top: bottom - top, bottom }
}
const partOf = ({ top, bottom }: Fraction, total: number) => (total / bottom) * top

export function fractionsExpected(e: FractionsExercise): FractionsAnswer {
  switch (e.kind) {
    case 'read':
    case 'words':
      return fractionKey(e.fraction)
    case 'paint':
      return e.fraction.top
    case 'missing':
      return fractionKey(missingOf(e.fraction))
    case 'compare':
      return fractionKey(biggest(e.first, e.second))
    case 'of':
      return partOf(e.fraction, e.total)
    case 'problem':
      return e.template === 'eat' ? partOf(e.fraction, e.total) : e.total - partOf(e.fraction, e.total)
  }
}

export function problemText(e: Extract<FractionsExercise, { kind: 'problem' }>) {
  const share = SHARE[e.fraction.bottom]
  return e.template === 'eat'
    ? `Hay ${e.total} galletas y se comen ${share}. ¿Cuántas galletas se comen?`
    : `Hay ${e.total} cromos y se regala ${share}. ¿Cuántos cromos quedan?`
}

export function fractionsPrompt(e: FractionsExercise): string {
  switch (e.kind) {
    case 'read':
      return '¿Qué parte de la pizza está pintada?'
    case 'paint':
      return `Pinta ${fractionWords(e.fraction)} de la pizza`
    case 'missing':
      return '¿Qué parte falta por pintar para tener la pizza entera?'
    case 'words':
      return `¿Cuál es «${fractionWords(e.fraction)}»?`
    case 'compare':
      return '¿Cuál es mayor?'
    case 'of':
      return e.fraction.top === 1
        ? `¿Cuánto es ${SHARE[e.fraction.bottom]} de ${e.total}?`
        : `¿Cuánto son ${fractionWords(e.fraction)} de ${e.total}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

function hint(e: FractionsExercise, answer: FractionsAnswer): string {
  switch (e.kind) {
    case 'read':
      return 'Abajo van todos los trozos iguales y arriba, solo los pintados.'
    case 'paint':
      return Number(answer) < e.fraction.top
        ? 'Faltan trozos. El número de arriba dice cuántos se pintan.'
        : 'Has pintado de más. El número de arriba dice cuántos se pintan.'
    case 'missing':
      return 'Cuenta los trozos blancos: esos son los que faltan. Abajo van todos los trozos.'
    case 'words':
      return 'La primera palabra es el número de arriba. «Medios», «tercios», «cuartos» o «quintos» dice el de abajo.'
    case 'compare':
      return 'Mira las dos pizzas. Cuantos más trozos se hacen, más pequeño es cada uno.'
    case 'of':
      return e.fraction.top > 1 && answer === e.total / e.fraction.bottom
        ? `Eso es una sola parte. Ahora coge ${e.fraction.top}.`
        : `Reparte ${e.total} en ${e.fraction.bottom} partes iguales y coge las que dice el número de arriba.`
    case 'problem':
      return e.template === 'left' && answer === partOf(e.fraction, e.total)
        ? 'Eso es lo que se regala. La pregunta es cuántos quedan.'
        : `Reparte ${e.total} en ${e.fraction.bottom} partes iguales.`
  }
}

export function fractionsCheck(e: FractionsExercise, answer: FractionsAnswer) {
  const correct = answer === fractionsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function fractionsSolve(e: FractionsExercise): string[] {
  switch (e.kind) {
    case 'read':
      return [`Hay ${e.fraction.bottom} trozos iguales y los pintados son ${e.fraction.top}: ${fractionWords(e.fraction)}.`]
    case 'paint':
      return [`La pizza tiene ${e.fraction.bottom} trozos iguales y se pintan ${e.fraction.top}.`]
    case 'missing': {
      const rest = missingOf(e.fraction)
      return [`La pizza entera tiene ${e.fraction.bottom} trozos. Falta ${fractionWords(rest)}.`]
    }
    case 'words':
      return [`«${fractionWords(e.fraction)}» se escribe ${fractionKey(e.fraction)}.`]
    case 'compare': {
      const big = biggest(e.first, e.second)
      return e.first.bottom === e.second.bottom
        ? [`Los trozos son iguales de grandes: es mayor la que tiene más, ${fractionWords(big)}.`]
        : [`Con menos cortes, el trozo es más grande: es mayor ${fractionWords(big)}.`]
    }
    case 'of':
    case 'problem': {
      const { top, bottom } = e.fraction
      const one = e.total / bottom
      const steps = [`${e.total} : ${bottom} = ${one}. Cada parte tiene ${one}.`]
      if (top > 1) steps.push(`Se cogen ${top} partes: ${top} × ${one} = ${partOf(e.fraction, e.total)}.`)
      if (e.kind === 'problem' && e.template === 'left') steps.push(`Quedan ${e.total} − ${one} = ${e.total - one}.`)
      return steps
    }
  }
}
