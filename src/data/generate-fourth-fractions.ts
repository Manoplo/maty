// Módulo 6 de 4.º, «Fracciones»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { fractionKey, fractionWords, type Fraction } from './generate-fractions'

export const DENOMINATORS_9 = [2, 3, 4, 5, 6, 7, 8, 9]

/** Todas las fracciones menores que la unidad con denominador de una cifra. */
export const PROPER_9: Fraction[] = DENOMINATORS_9.flatMap((bottom) =>
  Array.from({ length: bottom - 1 }, (_, i) => ({ top: i + 1, bottom })),
)

export type Sign = '<' | '=' | '>'
export type Kind = 'propia' | 'impropia'

export type FourthFractionsExercise =
  | { kind: 'read'; fraction: Fraction; options: string[] }
  | { kind: 'paint'; fraction: Fraction }
  | { kind: 'terms'; fraction: Fraction; ask: 'numerador' | 'denominador' }
  | { kind: 'words'; fraction: Fraction; options: string[] }
  | { kind: 'compare'; first: Fraction; second: Fraction }
  /** La fracción frente a la unidad. */
  | { kind: 'unit'; fraction: Fraction }
  | { kind: 'proper'; fraction: Fraction }
  /** Pasar una fracción impropia a número mixto: la opción buena y otras tres. */
  | { kind: 'mixed'; fraction: Fraction; options: string[] }
  | { kind: 'of'; fraction: Fraction; total: number }

export type FourthFractionsAnswer = string | number

const value = ({ top, bottom }: Fraction) => top / bottom

/** Un número mixto como texto: `2 1/3`. */
export const mixedKey = (whole: number, rest: Fraction) => `${whole} ${fractionKey(rest)}`
export const mixedOf = ({ top, bottom }: Fraction) => ({ whole: Math.floor(top / bottom), rest: { top: top % bottom, bottom } })

function choices(random: Random, answer: Fraction) {
  const { top, bottom } = answer
  const confusing = [
    { top: bottom - top, bottom },
    { top, bottom: bottom + 1 },
    { top, bottom: bottom - 1 },
  ]
  const picked = [answer]
  for (const f of [...confusing, ...random.shuffle(PROPER_9)]) {
    const valid = PROPER_9.some((p) => fractionKey(p) === fractionKey(f))
    if (valid && picked.length < 4 && picked.every((p) => value(p) !== value(f))) picked.push(f)
  }
  return random.shuffle(picked.map(fractionKey))
}

function mixedChoices(random: Random, fraction: Fraction) {
  const { whole, rest } = mixedOf(fraction)
  const { bottom } = fraction
  const options = new Set([mixedKey(whole, rest)])
  const candidates = [
    mixedKey(whole + 1, rest),
    mixedKey(Math.max(1, whole - 1), rest),
    mixedKey(whole, { top: bottom - rest.top, bottom }),
    mixedKey(rest.top, { top: whole, bottom }),
    mixedKey(whole + 2, rest),
    mixedKey(whole + 3, rest),
    mixedKey(whole, { top: rest.top, bottom: bottom < 9 ? bottom + 1 : bottom - 1 }),
  ]
  for (const key of random.shuffle(candidates)) if (options.size < 4) options.add(key)
  return random.shuffle([...options])
}

const proper = (random: Random) => random.pick(PROPER_9)

/** Una fracción mayor que la unidad que no es un número entero. */
function improper(random: Random): Fraction {
  const bottom = random.int(2, 9)
  return { top: random.int(bottom + 1, Math.min(bottom * 5, 49)), bottom }
}

function compare(random: Random, sameBottom: boolean): FourthFractionsExercise {
  if (sameBottom) {
    const bottom = random.int(3, 9)
    const [a, b] = random.shuffle(Array.from({ length: bottom - 1 }, (_, i) => i + 1))
    return { kind: 'compare', first: { top: a, bottom }, second: { top: b, bottom } }
  }
  const [a, b] = random.shuffle(DENOMINATORS_9).slice(0, 2)
  const top = random.int(1, Math.min(a, b) - 1)
  return { kind: 'compare', first: { top, bottom: a }, second: { top, bottom: b } }
}

function unit(random: Random): FourthFractionsExercise {
  const bottom = random.int(2, 9)
  const top = random.pick([random.int(1, bottom - 1), bottom, random.int(bottom + 1, bottom * 2)])
  return { kind: 'unit', fraction: { top, bottom } }
}

function of(random: Random): FourthFractionsExercise {
  const bottom = random.int(2, 9)
  return { kind: 'of', fraction: { top: random.int(1, bottom - 1), bottom }, total: bottom * random.int(2, 9) }
}

const MAKERS: ((random: Random) => FourthFractionsExercise)[] = [
  (random) => {
    const fraction = proper(random)
    return { kind: 'read', fraction, options: choices(random, fraction) }
  },
  (random) => ({ kind: 'paint', fraction: proper(random) }),
  (random) => ({ kind: 'terms', fraction: proper(random), ask: random.pick(['numerador', 'denominador'] as const) }),
  (random) => {
    const fraction = proper(random)
    return { kind: 'words', fraction, options: choices(random, fraction) }
  },
  (random) => compare(random, true),
  (random) => compare(random, false),
  unit,
  (random) => ({ kind: 'proper', fraction: random.pick([proper(random), improper(random)]) }),
  (random) => {
    const fraction = improper(random)
    // Que no sea un entero: así hay una parte que sobra.
    const fixed = fraction.top % fraction.bottom === 0 ? { ...fraction, top: fraction.top + 1 } : fraction
    return { kind: 'mixed', fraction: fixed, options: mixedChoices(random, fixed) }
  },
  of,
]

/** Leer, pintar, términos, palabras, dos comparaciones, la unidad, propia o impropia, mixto y una cantidad. */
export function fourthFractionsSeries(seed: number): FourthFractionsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthFractionsExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_FRACTIONS_GUIDED: { exercise: FourthFractionsExercise; hint: string }[] = [
  {
    exercise: { kind: 'read', fraction: { top: 5, bottom: 8 }, options: ['5/8', '3/8', '5/9', '8/5'] },
    hint: 'Cuenta primero en cuántos trozos iguales está partida: va abajo. Luego cuenta los pintados: van arriba.',
  },
  {
    exercise: { kind: 'mixed', fraction: { top: 7, bottom: 3 }, options: ['2 1/3', '1 1/3', '2 2/3', '3 2/3'] },
    hint: 'Mira cuántas veces cabe el 3 en el 7: son las unidades enteras. Lo que sobra es el numerador.',
  },
]

export function fourthFractionsPrompt(e: FourthFractionsExercise): string {
  switch (e.kind) {
    case 'read':
      return '¿Qué parte de la pizza está pintada?'
    case 'paint':
      return `Pinta ${fractionWords(e.fraction)} de la pizza`
    case 'terms':
      return `¿Cuál es el ${e.ask} de esta fracción?`
    case 'words':
      return `¿Cuál es «${fractionWords(e.fraction)}»?`
    case 'compare':
      return '¿Cuál es mayor?'
    case 'unit':
      return '¿Es menor, igual o mayor que la unidad?'
    case 'proper':
      return '¿Es una fracción propia o impropia?'
    case 'mixed':
      return `¿Cómo se escribe ${fractionWords(e.fraction)} como número mixto?`
    case 'of':
      return `¿Cuánto es ${fractionWords(e.fraction)} de ${e.total}?`
  }
}

export function fourthFractionsExpected(e: FourthFractionsExercise): FourthFractionsAnswer {
  switch (e.kind) {
    case 'read':
    case 'words':
      return fractionKey(e.fraction)
    case 'paint':
      return e.fraction.top
    case 'terms':
      return e.ask === 'numerador' ? e.fraction.top : e.fraction.bottom
    case 'compare':
      return fractionKey(value(e.first) > value(e.second) ? e.first : e.second)
    case 'unit':
      return e.fraction.top < e.fraction.bottom ? '<' : e.fraction.top === e.fraction.bottom ? '=' : '>'
    case 'proper':
      return e.fraction.top < e.fraction.bottom ? 'propia' : 'impropia'
    case 'mixed': {
      const { whole, rest } = mixedOf(e.fraction)
      return mixedKey(whole, rest)
    }
    case 'of':
      return (e.total / e.fraction.bottom) * e.fraction.top
  }
}

function hint(e: FourthFractionsExercise, answer: FourthFractionsAnswer): string {
  switch (e.kind) {
    case 'read':
      return 'Abajo van todos los trozos iguales y arriba, solo los pintados.'
    case 'paint':
      return Number(answer) < e.fraction.top
        ? 'Faltan trozos. El número de arriba dice cuántos se pintan.'
        : 'Has pintado de más. El número de arriba dice cuántos se pintan.'
    case 'terms':
      return 'El numerador es el número de arriba y el denominador, el de abajo.'
    case 'words':
      return 'La primera palabra es el número de arriba. «Medios», «tercios», «cuartos»… dice el de abajo.'
    case 'compare':
      return e.first.bottom === e.second.bottom
        ? 'Los trozos son igual de grandes: es mayor la que tiene más trozos.'
        : 'Con menos cortes, el trozo es más grande.'
    case 'unit':
      return 'Compara el número de arriba con el de abajo: si es menor, no llega a la unidad.'
    case 'proper':
      return 'Una fracción propia tiene el numerador menor que el denominador.'
    case 'mixed':
      return 'Mira cuántas veces cabe el denominador en el numerador: son las unidades enteras.'
    case 'of':
      return `Reparte ${e.total} en ${e.fraction.bottom} partes iguales y coge las que dice el número de arriba.`
  }
}

export function fourthFractionsCheck(e: FourthFractionsExercise, answer: FourthFractionsAnswer) {
  const correct = answer === fourthFractionsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function fourthFractionsSolve(e: FourthFractionsExercise): string[] {
  switch (e.kind) {
    case 'read':
      return [`Hay ${e.fraction.bottom} trozos iguales y los pintados son ${e.fraction.top}: ${fractionWords(e.fraction)}.`]
    case 'paint':
      return [`La pizza tiene ${e.fraction.bottom} trozos iguales y se pintan ${e.fraction.top}.`]
    case 'terms':
      return [`En ${fractionKey(e.fraction)}, el numerador es ${e.fraction.top} y el denominador es ${e.fraction.bottom}.`]
    case 'words':
      return [`«${fractionWords(e.fraction)}» se escribe ${fractionKey(e.fraction)}.`]
    case 'compare':
      return [
        e.first.bottom === e.second.bottom
          ? 'Los trozos son iguales de grandes: es mayor la que tiene más.'
          : 'Con menos cortes, el trozo es más grande.',
        `Es mayor ${fractionWords(value(e.first) > value(e.second) ? e.first : e.second)}.`,
      ]
    case 'unit': {
      const { top, bottom } = e.fraction
      return [
        `La unidad entera sería ${bottom}/${bottom}.`,
        top < bottom ? `${top} es menor que ${bottom}: no llega a la unidad.` : top === bottom ? `${top} es igual que ${bottom}: es la unidad.` : `${top} es mayor que ${bottom}: pasa de la unidad.`,
      ]
    }
    case 'proper':
      return [
        e.fraction.top < e.fraction.bottom
          ? `${e.fraction.top} es menor que ${e.fraction.bottom}: es propia.`
          : `${e.fraction.top} es mayor que ${e.fraction.bottom}: es impropia.`,
      ]
    case 'mixed': {
      const { top, bottom } = e.fraction
      const { whole, rest } = mixedOf(e.fraction)
      return [
        `${top} : ${bottom} = ${whole}, y sobran ${rest.top}.`,
        `Son ${whole} unidades enteras y ${fractionKey(rest)}: ${mixedKey(whole, rest)}.`,
      ]
    }
    case 'of': {
      const { top, bottom } = e.fraction
      const one = e.total / bottom
      const steps = [`${e.total} : ${bottom} = ${one}. Cada parte tiene ${one}.`]
      if (top > 1) steps.push(`Se cogen ${top} partes: ${top} × ${one} = ${top * one}.`)
      return steps
    }
  }
}
