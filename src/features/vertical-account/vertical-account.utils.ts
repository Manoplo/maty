import { columnName, explainAccount, generateAccounts, wrongColumns, type Account } from '../../data/generate-accounts'
import type { Level, Operation, SubtractionMethod } from '../../lib/account-session'

export type AccountExercise = Account & { method: SubtractionMethod }

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : items[0]

export const accountSeries = (op: Operation, level: Level, method: SubtractionMethod, seed: number) =>
  generateAccounts(op, level, seed).map((account): AccountExercise => ({ ...account, method }))

/** Se corrige al terminar la cuenta y se señalan las columnas mal, de derecha a izquierda. */
export function checkAccount(account: Account, answer: string[]) {
  const wrong = wrongColumns(account, answer)
  return wrong.length === 0
    ? { correct: true }
    : { correct: false, hint: `Casi. Revisa ${list(wrong.map(columnName))}.` }
}

export const solveAccount = (exercise: AccountExercise) => explainAccount(exercise, exercise.method)
