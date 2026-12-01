// Módulo 4 de 3.º, «Las tablas de multiplicar»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { explainFact } from './times-table'

export type TablesExercise =
  /** Una cuadrícula de objetos: cuántos hay. */
  | { kind: 'array'; a: number; b: number }
  /** Qué multiplicación es una suma de `a` veces `b`. */
  | { kind: 'repeated'; a: number; b: number; options: [string, number][]; answer: number }
  | { kind: 'product'; a: number; b: number }
  /** `a × ¿? = a × b`. */
  | { kind: 'missing'; a: number; b: number }
  | { kind: 'times'; n: number; times: 2 | 3 }
  | { kind: 'problem'; template: number; a: number; b: number }

export const TABLE_PROBLEMS: ((a: number, b: number) => string)[] = [
  (a, b) => `Hay ${a} cajas con ${b} pinturas cada una. ¿Cuántas pinturas hay?`,
  (a, b) => `En el comedor hay ${a} mesas y en cada mesa se sientan ${b} personas. ¿Cuántas personas caben?`,
  (a, b) => `Un álbum tiene ${a} páginas con ${b} cromos en cada una. ¿Cuántos cromos caben?`,
]

export const TIMES_NAMES = { 2: 'doble', 3: 'triple' }

/** Un factor entre 2 y 9: las tablas que más cuestan. */
const factor = (random: Random) => random.int(2, 9)

function repeated(random: Random): TablesExercise {
  const a = random.int(3, 5)
  let b = a
  while (b === a) b = random.int(2, 9)
  const right: [string, number] = [`${a} × ${b}`, a * b]
  const wrong: [string, number][] = [
    [`${a} + ${b}`, a + b],
    [`${b} × ${b}`, b * b],
    [`${a} × ${a}`, a * a],
    [`${a + 1} × ${b}`, (a + 1) * b],
  ]
  const unique = wrong.filter(([text], i) => wrong.findIndex(([other]) => other === text) === i)
  const options = random.shuffle([right, ...random.shuffle(unique).slice(0, 3)])
  return { kind: 'repeated', a, b, options, answer: options.indexOf(right) }
}

/** Una cuadrícula, una suma repetida, cuatro productos, un hueco, doble, triple y un problema. */
export function tablesSeries(seed: number): TablesExercise[] {
  const random = createRandom(seed)
  const products = new Map<string, TablesExercise>()
  while (products.size < 4) {
    const [a, b] = [factor(random), factor(random)]
    products.set(`${Math.min(a, b)} ${Math.max(a, b)}`, { kind: 'product', a, b })
  }
  return random.shuffle<TablesExercise>([
    { kind: 'array', a: random.int(2, 6), b: random.int(3, 8) },
    repeated(random),
    ...products.values(),
    { kind: 'missing', a: factor(random), b: factor(random) },
    { kind: 'times', times: 2, n: random.int(12, 450) },
    { kind: 'times', times: 3, n: random.int(11, 120) },
    { kind: 'problem', template: random.int(0, TABLE_PROBLEMS.length - 1), a: factor(random), b: factor(random) },
  ])
}

export const TABLES_GUIDED: { exercise: TablesExercise; hint: string }[] = [
  {
    exercise: { kind: 'array', a: 3, b: 4 },
    hint: 'Cuenta las filas y cuántos hay en cada una. Son 3 veces 4.',
  },
  {
    exercise: { kind: 'times', times: 2, n: 14 },
    hint: 'El doble es dos veces el número: suma 14 + 14.',
  },
]

export function tablesPrompt(e: TablesExercise): string {
  switch (e.kind) {
    case 'array':
      return '¿Cuántos cuadrados hay?'
    case 'repeated':
      return `¿Qué multiplicación es ${Array(e.a).fill(e.b).join(' + ')}?`
    case 'product':
      return '¿Cuánto es?'
    case 'missing':
      return '¿Qué número falta?'
    case 'times':
      return `¿Cuál es el ${TIMES_NAMES[e.times]} de ${e.n}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function tablesExpected(e: TablesExercise): number {
  switch (e.kind) {
    case 'repeated':
      return e.answer
    case 'missing':
      return e.b
    case 'times':
      return e.n * e.times
    default:
      return e.a * e.b
  }
}

function hint(e: TablesExercise): string {
  switch (e.kind) {
    case 'array':
      return 'Cuenta una fila y piensa cuántas veces se repite.'
    case 'repeated':
      return 'Cuenta cuántas veces se repite el número.'
    case 'product':
      return `Piensa en ${e.b} ${e.b === 1 ? 'vez' : 'veces'} ${e.a}.`
    case 'missing':
      return `Recorre la tabla del ${e.a} hasta llegar a ${e.a * e.b}.`
    case 'times':
      return e.times === 2 ? 'El doble es dos veces el número.' : 'El triple es tres veces el número.'
    case 'problem':
      return 'Hay varios grupos iguales: se multiplica.'
  }
}

export function tablesCheck(e: TablesExercise, answer: number) {
  return answer === tablesExpected(e) ? { correct: true } : { correct: false, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function tablesSolve(e: TablesExercise): string[] {
  switch (e.kind) {
    case 'array':
      return [`Hay ${e.a} filas de ${e.b}.`, ...explainFact({ table: e.b, n: e.a })]
    case 'repeated':
      return [`El ${e.b} se repite ${e.a} veces: es ${e.a} × ${e.b}.`]
    case 'product':
      return explainFact({ table: e.a, n: e.b })
    case 'missing':
      return [`En la tabla del ${e.a}: ${e.a} × ${e.b} = ${e.a * e.b}.`, `Falta el ${e.b}.`]
    case 'times':
      return [`${Array(e.times).fill(e.n).join(' + ')} = ${e.n * e.times}.`]
    case 'problem':
      return [`Son ${e.a} grupos de ${e.b}.`, `${e.a} × ${e.b} = ${e.a * e.b}.`]
  }
}

/** El resultado de la tabla pitagórica que se practica al resolverlo, si lo hay. */
export function tablesFact(e: TablesExercise): [number, number] | null {
  if (e.kind === 'repeated' || e.kind === 'times') return null
  return [e.a, e.b]
}
