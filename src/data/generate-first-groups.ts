// Módulo 5 de 1.º, «Sumar igual y repartir»: ejercicios, corrección y explicaciones.
import { THINGS, THING_NAMES, type Thing } from '../componentes/counters/counters.utils.ts'
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

export type FirstGroupsExercise =
  | { kind: 'total'; thing: Thing; groups: number; size: number }
  | { kind: 'times'; groups: number; size: number; options: [number, number][] }
  | { kind: 'product'; groups: number; size: number }
  | { kind: 'array'; rows: number; columns: number }
  | { kind: 'swap'; a: number; b: number; options: [number, number][] }
  | { kind: 'skip'; table: 2 | 5 | 10; from: number }
  | { kind: 'share'; total: number; plates: number }
  | { kind: 'each'; thing: Thing; total: number; plates: number }
  | { kind: 'groups'; thing: Thing; total: number; size: number }

export type FirstGroupsKind = FirstGroupsExercise['kind']
/** `share` responde con lo que hay en cada plato; el resto, con un número. */
export type FirstGroupsAnswer = number | number[]

const TABLES = [2, 5, 10] as const

/** Dos números distintos entre 2 y 5. */
function pair(random: Random): [number, number] {
  const a = random.int(2, 5)
  let b = a
  while (b === a) b = random.int(2, 5)
  return [a, b]
}

const feminine = (thing: Thing) => THING_NAMES[thing].gender === 'f'

const GENERATORS: { [K in FirstGroupsKind]: (random: Random) => Extract<FirstGroupsExercise, { kind: K }> } = {
  total: (random) => ({ kind: 'total', thing: random.pick(THINGS), groups: random.int(2, 4), size: random.int(2, 5) }),
  times: (random) => {
    const [groups, size] = pair(random)
    const options: [number, number][] = [[groups, size], [groups + 1, size], [groups, size + 1]]
    return { kind: 'times', groups, size, options: random.shuffle(options) }
  },
  product: (random) => ({
    kind: 'product',
    groups: random.int(2, 5),
    size: random.pick([2, 3, 4, 5, 10] as const),
  }),
  array: (random) => ({ kind: 'array', rows: random.int(2, 4), columns: random.int(2, 5) }),
  swap: (random) => {
    const [a, b] = pair(random)
    const options: [number, number][] = [[b, a], [a, b + 1], [a + 1, b]]
    return { kind: 'swap', a, b, options: random.shuffle(options) }
  },
  skip: (random) => ({ kind: 'skip', table: random.pick(TABLES), from: random.int(1, 4) }),
  share: (random) => shareOf(random),
  each: (random) => {
    const { total, plates } = shareOf(random)
    return { kind: 'each', thing: random.pick(THINGS), total, plates }
  },
  groups: (random) => {
    const size = random.int(2, 5)
    return { kind: 'groups', thing: random.pick(THINGS), size, total: size * random.int(2, 5) }
  },
}

function shareOf(random: Random): Extract<FirstGroupsExercise, { kind: 'share' }> {
  const plates = random.int(2, 4)
  return { kind: 'share', plates, total: plates * random.int(1, 5) }
}

/** Nueve tipos y un producto más: son las cuentas que más se practican. */
export function firstGroupsSeries(seed: number): FirstGroupsExercise[] {
  const random = createRandom(seed)
  const kinds = Object.keys(GENERATORS) as FirstGroupsKind[]
  const seen = new Set<string>()
  return random.shuffle([...kinds, 'product' as const]).slice(0, SERIES).map((kind) => {
    let exercise: FirstGroupsExercise
    do exercise = GENERATORS[kind](random)
    while (seen.has(JSON.stringify(exercise)))
    seen.add(JSON.stringify(exercise))
    return exercise
  })
}

export const FIRST_GROUPS_GUIDED: { exercise: FirstGroupsExercise; hint: string }[] = [
  {
    exercise: { kind: 'total', thing: 'apple', groups: 3, size: 2 },
    hint: 'Hay 3 grupos de 2. Cuenta: 2, 4, 6.',
  },
  {
    exercise: { kind: 'share', total: 8, plates: 2 },
    hint: 'Toca los platos para repartir uno a uno: primero uno en cada plato, y vuelve a empezar.',
  },
]

/** Los términos de una tabla: 2, 4, 6… */
export const termsOf = (table: number, from: number, count: number) =>
  Array.from({ length: count }, (_, i) => table * (from + i))

export const SKIP_SHOWN = 3

export function firstGroupsPrompt(e: FirstGroupsExercise): string {
  switch (e.kind) {
    case 'total':
      return `¿${feminine(e.thing) ? 'Cuántas' : 'Cuántos'} ${THING_NAMES[e.thing].many} hay en total?`
    case 'times':
      return '¿Qué multiplicación es esta suma?'
    case 'product':
      return '¿Cuánto es?'
    case 'array':
      return '¿Cuántos cuadrados hay en total?'
    case 'swap':
      return `¿Qué da lo mismo que ${e.a} × ${e.b}?`
    case 'skip':
      return '¿Qué número sigue?'
    case 'share':
      return `Reparte ${e.total} entre ${e.plates} platos`
    case 'each':
    case 'groups':
      return 'Resuelve el problema'
  }
}

export function firstGroupsExpected(e: FirstGroupsExercise): FirstGroupsAnswer {
  switch (e.kind) {
    case 'total':
    case 'product':
      return e.groups * e.size
    case 'times':
      return e.options.findIndex(([x, y]) => x === e.groups && y === e.size)
    case 'array':
      return e.rows * e.columns
    case 'swap':
      return e.options.findIndex(([x, y]) => x === e.b && y === e.a)
    case 'skip':
      return e.table * (e.from + SKIP_SHOWN)
    case 'share':
      return Array<number>(e.plates).fill(e.total / e.plates)
    case 'each':
      return e.total / e.plates
    case 'groups':
      return e.total / e.size
  }
}

export function problemText(e: Extract<FirstGroupsExercise, { kind: 'each' | 'groups' }>) {
  const { many, gender } = THING_NAMES[e.thing]
  if (e.kind === 'each') {
    return `Maty tiene ${e.total} ${many} y las reparte entre ${e.plates} platos. ${gender === 'f' ? '¿Cuántas le tocan' : '¿Cuántos le tocan'} a cada plato?`
  }
  return `Hay ${e.total} ${many}. Se hacen grupos de ${e.size}. ¿Cuántos grupos salen?`
}

function hint(e: FirstGroupsExercise, answer: FirstGroupsAnswer): string {
  switch (e.kind) {
    case 'total':
      return `Hay ${e.groups} grupos de ${e.size}. Súmalos: ${Array(e.groups).fill(e.size).join(' + ')}.`
    case 'times':
      return 'El primer número dice cuántas veces se repite; el segundo, qué se repite.'
    case 'product':
      return `Es ${Array(e.groups).fill(e.size).join(' + ')}.`
    case 'array':
      return 'Cuenta una fila y repite tantas veces como filas hay.'
    case 'swap':
      return 'En la multiplicación también se puede cambiar el orden.'
    case 'skip':
      return `Se cuenta de ${e.table} en ${e.table}.`
    case 'share':
      return new Set(answer as number[]).size > 1
        ? 'Cada plato tiene que tener lo mismo.'
        : 'Todavía quedan por repartir.'
    case 'each':
      return 'Reparte uno a uno hasta que no quede ninguno.'
    case 'groups':
      return `Cuenta de ${e.size} en ${e.size} hasta llegar a ${e.total}.`
  }
}

export function firstGroupsCheck(e: FirstGroupsExercise, answer: FirstGroupsAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(firstGroupsExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

const repeated = (n: number, times: number) => Array(times).fill(n).join(' + ')

/** La solución explicada, frase a frase. */
export function firstGroupsSolve(e: FirstGroupsExercise): string[] {
  switch (e.kind) {
    case 'total':
    case 'product':
      return [`${repeated(e.size, e.groups)} = ${e.groups * e.size}`, `${e.groups} × ${e.size} = ${e.groups * e.size}`]
    case 'times':
      return [`${repeated(e.size, e.groups)}: el ${e.size} se repite ${e.groups} veces.`, `${e.groups} × ${e.size}`]
    case 'array':
      return [`${repeated(e.columns, e.rows)} = ${e.rows * e.columns}`, `${e.rows} × ${e.columns} = ${e.rows * e.columns}`]
    case 'swap':
      return [`${e.a} × ${e.b} = ${e.b} × ${e.a}`, 'Al multiplicar también se pueden cambiar de sitio.']
    case 'skip':
      return [`De ${e.table} en ${e.table}: ${termsOf(e.table, e.from, SKIP_SHOWN + 1).join(', ')}.`]
    case 'share':
    case 'each':
      return [`${e.total} entre ${e.plates}: a cada plato le tocan ${e.total / e.plates}.`]
    case 'groups':
      return [`${e.total} en grupos de ${e.size}: salen ${e.total / e.size} grupos.`]
  }
}
