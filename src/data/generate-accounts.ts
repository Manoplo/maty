// Generación de cuentas, y corrección y explicación de las que van en vertical.
// Las columnas se cuentan desde la derecha: 0 son las unidades.
// La división se corrige y se explica en `divide.ts`.
import type { Level, Operation, SubtractionMethod } from '../lib/account-session'
import { SERIES } from '../lib/module-session'
import { createRandom, type Random } from '../lib/random-seed'

export interface Account {
  op: Operation
  /** En la división, el dividendo. */
  a: number
  /** En la división, el divisor. */
  b: number
}

/** Una cuenta lista para resolver: `method` solo afecta a las restas. */
export type AccountExercise = Account & { method: SubtractionMethod }

const ADDING_LEVELS = {
  1: 'Hasta 20',
  2: 'Dos cifras, sin llevadas',
  3: 'Hasta cuatro cifras, con llevadas',
  4: 'Números grandes',
}

export const LEVEL_NAMES: Record<Operation, Partial<Record<Level, string>>> = {
  sum: ADDING_LEVELS,
  subtraction: ADDING_LEVELS,
  multiplication: { 2: 'Tablas del 2, 5 y 10', 3: 'Todas las tablas y por una cifra', 4: 'Por dos cifras' },
  division: { 3: 'Repartos exactos', 4: 'Entre una cifra, con resto' },
}

const NAMES = [
  'unidades',
  'decenas',
  'centenas',
  'millares',
  'decenas de millar',
  'centenas de millar',
  'millones',
]

/** «las decenas», «los millares». */
export const columnName = (column: number) => `${column === 3 || column === 6 ? 'los' : 'las'} ${NAMES[column]}`

const length = (n: number) => String(n).length
const digit = (n: number, column: number) => Math.floor(n / 10 ** column) % 10

/** En la división, el cociente. */
export function resultOf({ op, a, b }: Account) {
  if (op === 'sum') return a + b
  if (op === 'subtraction') return a - b
  return op === 'multiplication' ? a * b : Math.floor(a / b)
}

/** Sumas y productos reservan las columnas del resultado más largo, para no desvelarlo. */
export function columnsOf({ op, a, b }: Account) {
  if (op === 'multiplication') return length(a) + length(b)
  return Math.max(length(a), length(b)) + (op === 'sum' ? 1 : 0)
}

/** Multiplicar por dos cifras necesita una fila por cada una antes de sumar. */
export const needsPartials = ({ op, b }: Account) => op === 'multiplication' && b > 10

const someColumn = ({ a, b }: Account, test: (da: number, db: number) => boolean) =>
  Array.from({ length: length(Math.max(a, b)) }, (_, i) => i).some((i) => test(digit(a, i), digit(b, i)))

/** Si la cuenta obliga a llevarse en alguna columna. */
export const hasCarry = (account: Account) =>
  someColumn(account, account.op === 'sum' ? (da, db) => da + db >= 10 : (da, db) => da < db)

/** Un número con exactamente `digits` cifras. */
const sized = (random: Random, digits: number) => random.int(10 ** (digits - 1), 10 ** digits - 1)

function multiplication(level: Level, random: Random): Account {
  const op = 'multiplication'
  // El número mayor se coloca arriba.
  const ordered = (x: number, y: number): Account => ({ op, a: Math.max(x, y), b: Math.min(x, y) })
  if (level <= 2) return ordered(random.int(1, 10), random.pick([2, 5, 10]))
  if (level === 3) {
    // Una de cada tres, aproximadamente, es de las tablas.
    if (random.int(1, 3) === 1) return ordered(random.int(2, 10), random.int(2, 9))
    return { op, a: sized(random, random.int(2, 3)), b: random.int(2, 9) }
  }
  // Sin ceros en las unidades del multiplicador: la primera fila no tendría nada que calcular.
  return { op, a: sized(random, random.int(2, 3)), b: random.int(1, 9) * 10 + random.int(1, 9) }
}

function division(level: Level, random: Random): Account {
  const op = 'division'
  const b = random.int(2, 9)
  if (level <= 3) return { op, a: b * random.int(1, 10), b }
  // Casi siempre sobra algo, pero no siempre.
  const exact = random.int(1, 5) === 1
  const a = sized(random, random.int(2, 3))
  const rest = a % b
  if (exact) return { op, a: a - rest, b }
  return { op, a: rest === 0 ? a - random.int(1, b - 1) : a, b }
}

function candidate(op: Operation, level: Level, random: Random): Account | null {
  if (op === 'multiplication') return multiplication(level, random)
  if (op === 'division') {
    const account = division(level, random)
    return account.a >= 10 || level <= 3 ? account : null
  }
  if (level === 1) {
    if (op === 'sum') {
      const a = random.int(1, 19)
      return { op, a, b: random.int(1, 20 - a) }
    }
    const a = random.int(2, 20)
    return { op, a, b: random.int(1, a - 1) }
  }

  if (level === 2) {
    // Se eligen las cifras columna a columna para que nunca haya llevadas.
    const tens = op === 'sum' ? random.int(1, 8) : random.int(1, 9)
    const otherTens = op === 'sum' ? random.int(1, 9 - tens) : random.int(1, tens)
    const units = random.int(0, 9)
    const otherUnits = random.int(0, op === 'sum' ? 9 - units : units)
    const a = tens * 10 + units
    const b = otherTens * 10 + otherUnits
    return op === 'sum' || a > b ? { op, a, b } : null
  }

  const first = level === 3 ? random.int(2, 4) : random.int(5, 6)
  const second = level === 3 ? random.int(2, 4) : random.int(4, first)
  let a = sized(random, first)
  let b = sized(random, second)
  if (op === 'subtraction' && a < b) [a, b] = [b, a]
  const account = { op, a, b }
  const limit = level === 3 ? 9999 : 999_999
  const inRange = op === 'sum' ? a + b <= limit : a > b
  return inRange && hasCarry(account) ? account : null
}

/** Una serie de cuentas distintas; la misma semilla da la misma serie. */
export function generateAccounts(op: Operation, level: Level, seed: number): Account[] {
  const random = createRandom(seed)
  const found = new Map<string, Account>()
  while (found.size < SERIES) {
    const account = candidate(op, level, random)
    if (account) found.set(`${account.a} ${account.b}`, account)
  }
  return [...found.values()]
}

/** El resultado repartido en columnas; las que sobran por la izquierda quedan vacías. */
export function resultDigits(account: Account): string[] {
  const result = resultOf(account)
  return Array.from({ length: columnsOf(account) }, (_, i) => (i < length(result) ? String(digit(result, i)) : ''))
}

/** Columnas mal escritas. Un cero a la izquierda del resultado se acepta. */
export function wrongColumns(account: Account, answer: string[]): number[] {
  return resultDigits(account).flatMap((expected, i) => {
    const given = answer[i] ?? ''
    const right = expected === '' ? given === '' || given === '0' : given === expected
    return right ? [] : [i]
  })
}

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : items[0]

/** Se corrige al terminar la cuenta y se señalan las columnas mal, de derecha a izquierda. */
export function checkAccount(account: Account, answer: string[]) {
  const wrong = wrongColumns(account, answer)
  return wrong.length === 0
    ? { correct: true }
    : { correct: false, hint: `Casi. Revisa ${list(wrong.map(columnName))}.` }
}

interface Column {
  /** Lo que se anota en la columna: llevada o nuevo valor del minuendo. */
  mark: string
  line: string
}

const title = (column: number) => NAMES[column][0].toUpperCase() + NAMES[column].slice(1)

function sumColumns(account: Account): Column[] {
  const { a, b } = account
  let carry = 0
  return resultDigits(account).map((expected, i) => {
    const carried = carry
    const parts = [a, b].filter((n) => i < length(n)).map((n) => digit(n, i))
    if (carried) parts.push(carried)
    const total = parts.reduce((sum, n) => sum + n, 0)
    carry = total >= 10 ? 1 : 0
    const mark = carried ? '1' : ''
    if (expected === '') return { mark, line: '' }
    const operation = parts.length > 1 ? `${parts.join(' + ')} = ${total}` : String(total)
    const write = carry ? `Escribe ${total % 10} y llévate 1.` : `Escribe ${total}.`
    return { mark, line: `${title(i)}: ${operation}. ${write}` }
  })
}

/** Una cifra por abajo: se multiplica de derecha a izquierda, llevándose. */
function oneDigitColumns(account: Account): Column[] {
  const { a, b } = account
  let carry = 0
  return resultDigits(account).map((_, i) => {
    const carried = carry
    const mark = carried ? String(carried) : ''
    if (i >= length(a)) return { mark: '', line: '' }
    const product = digit(a, i) * b
    const total = product + carried
    const last = i === length(a) - 1
    carry = last ? 0 : Math.floor(total / 10)
    const added = carried ? `, más ${carried} que llevas, ${total}` : ''
    const write = carry ? `Escribe ${total % 10} y llévate ${carry}.` : `Escribe ${total}.`
    return { mark, line: `${title(i)}: ${digit(a, i)} × ${b} = ${product}${added}. ${write}` }
  })
}

/** El producto de `a` por cada cifra de un multiplicador de dos cifras, ya desplazado. */
export function partialProducts({ a, b }: Account) {
  return [digit(b, 0), digit(b, 1)].map((factor, shift) => ({ factor, value: a * factor, shift }))
}

/** Las filas intermedias repartidas en columnas. */
export function partialDigits(account: Account): string[][] {
  return partialProducts(account).map(({ value, shift }) =>
    Array.from({ length: columnsOf(account) }, (_, i) => {
      const column = i - shift
      return column >= 0 && column < length(value) ? String(digit(value, column)) : ''
    }),
  )
}

function explainTable({ a, b }: Account) {
  const product = `${a} × ${b} = ${a * b}`
  if (a === 10) return `${product}: son ${b} ${b === 1 ? 'decena' : 'decenas'}.`
  if (b === 1) return `${product}: por 1, el número se queda igual.`
  return `${product}: es sumar ${Array(b).fill(a).join(' + ')}.`
}

function explainPartials(account: Account) {
  const [units, tens] = partialProducts(account)
  const { a, b } = account
  return [
    `Primera fila, las unidades: ${a} × ${units.factor} = ${units.value}.`,
    `Segunda fila, las decenas: ${a} × ${tens.factor} = ${tens.value}, un lugar a la izquierda.`,
    `Suma las filas: ${units.value} + ${tens.value * 10} = ${a * b}.`,
  ]
}

/** Método del colegio: la llevada se suma a la cifra de abajo. */
function addToSubtrahendColumns({ a, b }: Account): Column[] {
  let carry = 0
  return Array.from({ length: length(a) }, (_, i) => {
    const carried = carry
    const top = digit(a, i)
    const bottom = digit(b, i) + carried
    carry = top < bottom ? 1 : 0
    const used = top + carry * 10
    const added = carried ? `${digit(b, i)} + 1 = ${bottom}. ` : ''
    const bigger = carry ? `${bottom} es mayor que ${top}, así que usamos ${used}. ` : ''
    const take = `De ${bottom} a ${used} van ${used - bottom}.${carry ? ' Llévate 1.' : ''}`
    return { mark: carried ? '1' : '', line: `${title(i)}: ${added}${bigger}${take}` }
  })
}

/** Desagrupar: se pide una a la posición siguiente. */
function borrowColumns({ a, b }: Account): Column[] {
  let lent = 0
  return Array.from({ length: length(a) }, (_, i) => {
    const original = digit(a, i)
    const bottom = digit(b, i)
    const left = original - lent
    const gave = lent
    lent = left < bottom ? 1 : 0
    const top = left + lent * 10
    const steps = []
    if (gave) steps.push(left < 0 ? 'Había 0 y hay que prestar 1.' : `Había ${original} y prestó 1: quedan ${left}.`)
    if (lent) steps.push(`Pide 1 a ${columnName(i + 1)}: ahora son ${top}.`)
    steps.push(`${top} − ${bottom} = ${top - bottom}.`)
    return { mark: top === original ? '' : String(top), line: `${title(i)}: ${steps.join(' ')}` }
  })
}

function columns(account: Account, method: SubtractionMethod) {
  if (account.op === 'sum') return sumColumns(account)
  if (account.op === 'multiplication') {
    // Con dos cifras abajo las llevadas son de cada fila y no se anotan.
    return needsPartials(account) ? resultDigits(account).map(() => ({ mark: '', line: '' })) : oneDigitColumns(account)
  }
  return method === 'borrow' ? borrowColumns(account) : addToSubtrahendColumns(account)
}

export const marksFor = (account: Account, method: SubtractionMethod) => columns(account, method).map((c) => c.mark)

export function explainAccount(account: Account, method: SubtractionMethod) {
  if (account.op === 'multiplication') {
    if (needsPartials(account)) return explainPartials(account)
    if (account.a <= 10) return [explainTable(account)]
  }
  return columns(account, method)
    .map((c) => c.line)
    .filter(Boolean)
}
