// Sumas y restas en vertical: generación, corrección y explicación columna a columna.
// Las columnas se cuentan desde la derecha: 0 son las unidades.
import type { Level, Operation, SubtractionMethod } from '../lib/account-session'
import { SERIES } from '../lib/module-session'
import { createRandom, type Random } from '../lib/random-seed'

export interface Account {
  op: Operation
  a: number
  b: number
}

export const LEVEL_NAMES: Record<Level, string> = {
  1: 'Hasta 20',
  2: 'Dos cifras, sin llevadas',
  3: 'Hasta cuatro cifras, con llevadas',
  4: 'Números grandes',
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

export const resultOf = ({ op, a, b }: Account) => (op === 'sum' ? a + b : a - b)

/** La suma deja una columna libre a la izquierda para no desvelar cuántas cifras salen. */
export const columnsOf = ({ op, a, b }: Account) => Math.max(length(a), length(b)) + (op === 'sum' ? 1 : 0)

const someColumn = ({ a, b }: Account, test: (da: number, db: number) => boolean) =>
  Array.from({ length: length(Math.max(a, b)) }, (_, i) => i).some((i) => test(digit(a, i), digit(b, i)))

/** Si la cuenta obliga a llevarse en alguna columna. */
export const hasCarry = (account: Account) =>
  someColumn(account, account.op === 'sum' ? (da, db) => da + db >= 10 : (da, db) => da < db)

/** Un número con exactamente `digits` cifras. */
const sized = (random: Random, digits: number) => random.int(10 ** (digits - 1), 10 ** digits - 1)

function candidate(op: Operation, level: Level, random: Random): Account | null {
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
  return method === 'borrow' ? borrowColumns(account) : addToSubtrahendColumns(account)
}

export const marksFor = (account: Account, method: SubtractionMethod) => columns(account, method).map((c) => c.mark)

export const explainAccount = (account: Account, method: SubtractionMethod) =>
  columns(account, method)
    .map((c) => c.line)
    .filter(Boolean)
