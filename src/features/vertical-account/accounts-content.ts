import { OPERATION_NAMES } from '../../data/operation-names'
import type { Level, Operation, SubtractionMethod } from '../../lib/account-session'
import { defineExercises } from '../module-player/module-content'
import { VerticalAccount } from './vertical-account'
import { accountSeries, checkAccount, solveAccount, type AccountExercise } from './vertical-account.utils'

/** Las cuentas de una operación y un nivel, listas para el motor de ejercicios. */
export const accountsContent = (op: Operation, level: Level, method: SubtractionMethod) =>
  defineExercises<AccountExercise, string[]>({
    series: (seed) => accountSeries(op, level, method, seed),
    prompt: () => OPERATION_NAMES[op].prompt,
    check: checkAccount,
    solve: solveAccount,
    Exercise: VerticalAccount,
  })
