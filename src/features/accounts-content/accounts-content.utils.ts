import { generateAccounts, type AccountExercise } from '../../data/generate-accounts'
import type { Level, Operation, SubtractionMethod } from '../../lib/account-session'

export const accountSeries = (op: Operation, level: Level, method: SubtractionMethod, seed: number) =>
  generateAccounts(op, level, seed).map((account): AccountExercise => ({ ...account, method }))
