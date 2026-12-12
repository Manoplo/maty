// Módulo 2 de 1.º, «Sumar y restar hasta 9»: ejercicios, corrección y explicaciones.
import { THINGS, THING_NAMES, type Thing } from '../componentes/counters/counters.utils.ts'
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

export type Op = '+' | '−'

export type FirstSumsExercise =
  | { kind: 'join'; thing: Thing; a: number; b: number }
  | { kind: 'remove'; thing: Thing; a: number; b: number }
  | { kind: 'account'; op: Op; a: number; b: number }
  | { kind: 'swap'; a: number; b: number; options: [number, number][] }
  | { kind: 'series'; start: number; step: -1 | 1 }
  | { kind: 'problem'; op: Op; thing: Thing; a: number; b: number }

export type FirstSumsKind = FirstSumsExercise['kind']

/** Dos números de 1 en adelante que sumen como mucho 9. */
function addends(random: Random) {
  const a = random.int(1, 8)
  return { a, b: random.int(1, 9 - a) }
}

/** `a − b` con `a` hasta 9 y resultado que puede ser 0. */
function takeAway(random: Random) {
  const a = random.int(2, 9)
  return { a, b: random.int(1, a) }
}

function swap(random: Random): Extract<FirstSumsExercise, { kind: 'swap' }> {
  let pair = addends(random)
  while (pair.a === pair.b) pair = addends(random)
  const { a, b } = pair
  const total = a + b
  // Las trampas tienen otro total: una se queda corta y otra se pasa o se queda más corta.
  const short: [number, number] = a > 1 ? [b, a - 1] : [b - 1, a]
  const other: [number, number] = total < 9 ? [b + 1, a] : a > 2 ? [b, a - 2] : [b - 2, a]
  return { kind: 'swap', a, b, options: random.shuffle<[number, number]>([[b, a], short, other]) }
}

/** Dos sumas y dos restas en cifras, una de cada con dibujos y el resto del módulo. */
const PLAN: ((random: Random) => FirstSumsExercise)[] = [
  (random) => ({ kind: 'join', thing: random.pick(THINGS), ...addends(random) }),
  (random) => ({ kind: 'remove', thing: random.pick(THINGS), ...takeAway(random) }),
  (random) => ({ kind: 'account', op: '+', ...addends(random) }),
  (random) => ({ kind: 'account', op: '+', ...addends(random) }),
  (random) => ({ kind: 'account', op: '−', ...takeAway(random) }),
  (random) => ({ kind: 'account', op: '−', ...takeAway(random) }),
  swap,
  (random) => {
    const step = random.pick([-1, 1] as const)
    // Se ven tres números y se pide el cuarto, siempre entre 0 y 9.
    return { kind: 'series', step, start: step === 1 ? random.int(0, 6) : random.int(3, 9) }
  },
  (random) => ({ kind: 'problem', op: '+', thing: random.pick(THINGS), ...addends(random) }),
  (random) => ({ kind: 'problem', op: '−', thing: random.pick(THINGS), ...takeAway(random) }),
]

export function firstSumsSeries(seed: number): FirstSumsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random
    .shuffle(PLAN)
    .slice(0, SERIES)
    .map((make) => {
      let exercise: FirstSumsExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    })
}

export const FIRST_SUMS_GUIDED: { exercise: FirstSumsExercise; hint: string }[] = [
  {
    exercise: { kind: 'join', thing: 'apple', a: 3, b: 2 },
    hint: 'Juntamos los dos grupos. Cuenta todas las manzanas.',
  },
  {
    exercise: { kind: 'remove', thing: 'star', a: 6, b: 2 },
    hint: 'Las tachadas se van. Cuenta las que quedan.',
  },
]

export const seriesShown = (e: Extract<FirstSumsExercise, { kind: 'series' }>) =>
  [0, 1, 2].map((i) => e.start + i * e.step)

/** El enunciado del problema: frases cortas y una sola operación. */
export function problemText({ op, thing, a, b }: Extract<FirstSumsExercise, { kind: 'problem' }>) {
  const { one, many, gender } = THING_NAMES[thing]
  const named = `${a} ${a === 1 ? one : many}`
  const how = gender === 'f' ? 'Cuántas' : 'Cuántos'
  return op === '+'
    ? `Maty tiene ${named}. Le dan ${b} más. ¿${how} tiene ahora?`
    : `Maty tiene ${named}. Regala ${b}. ¿${how} le quedan?`
}

const total = (op: Op, a: number, b: number) => (op === '+' ? a + b : a - b)

export function firstSumsPrompt(e: FirstSumsExercise): string {
  switch (e.kind) {
    case 'join':
      return 'Junta los dos grupos. ¿Cuánto hay en total?'
    case 'remove':
      return 'Quita lo tachado. ¿Cuánto queda?'
    case 'account':
      return e.op === '+' ? 'Suma' : 'Resta'
    case 'swap':
      return `¿Qué suma da lo mismo que ${e.a} + ${e.b}?`
    case 'series':
      return '¿Qué número sigue?'
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** En `swap` la respuesta es la posición de la opción; en el resto, un número. */
export function firstSumsExpected(e: FirstSumsExercise): number {
  switch (e.kind) {
    case 'join':
      return e.a + e.b
    case 'remove':
      return e.a - e.b
    case 'account':
    case 'problem':
      return total(e.op, e.a, e.b)
    case 'swap':
      return e.options.findIndex(([x, y]) => x === e.b && y === e.a)
    case 'series':
      return e.start + 3 * e.step
  }
}

function hint(e: FirstSumsExercise): string {
  switch (e.kind) {
    case 'join':
      return 'Cuenta todo, lo de un grupo y lo del otro.'
    case 'remove':
      return 'Cuenta solo lo que no está tachado.'
    case 'account':
      return e.op === '+'
        ? `Empieza en ${e.a} y cuenta ${e.b} más.`
        : `Empieza en ${e.a} y cuenta ${e.b} hacia atrás.`
    case 'swap':
      return 'Busca los mismos dos números, cambiados de sitio.'
    case 'series':
      return e.step === 1 ? 'Los números suben de uno en uno.' : 'Los números bajan de uno en uno.'
    case 'problem':
      return e.op === '+' ? 'Le dan más: hay que sumar.' : 'Regala algo: hay que restar.'
  }
}

export function firstSumsCheck(e: FirstSumsExercise, answer: number) {
  const correct = answer === firstSumsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function firstSumsSolve(e: FirstSumsExercise): string[] {
  switch (e.kind) {
    case 'join':
      return [`${e.a} y ${e.b} son ${e.a + e.b}.`, `${e.a} + ${e.b} = ${e.a + e.b}`]
    case 'remove':
      return [`Había ${e.a} y se van ${e.b}.`, `${e.a} − ${e.b} = ${e.a - e.b}`]
    case 'account':
    case 'problem':
      return [`${e.a} ${e.op} ${e.b} = ${total(e.op, e.a, e.b)}`]
    case 'swap':
      return [`${e.a} + ${e.b} = ${e.b} + ${e.a}`, 'Al sumar, se pueden cambiar de sitio.']
    case 'series':
      return [`${[...seriesShown(e), firstSumsExpected(e)].join(', ')}.`]
  }
}
