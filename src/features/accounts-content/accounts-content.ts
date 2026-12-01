import { explainDivision, type DivisionAnswer } from '../../data/divide'
import { explainAccount, type AccountExercise } from '../../data/generate-accounts'
import { OPERATION_NAMES } from '../../data/operation-names'
import type { Level, Operation, SubtractionMethod } from '../../lib/account-session'
import { BoxDivision } from '../box-division/box-division'
import { checkDivision } from '../box-division/box-division.utils'
import { defineExercises } from '../module-player/module-content'
import { VerticalAccount } from '../vertical-account/vertical-account'
import { checkAccount } from '../vertical-account/vertical-account.utils'
import { accountSeries } from './accounts-content.utils'

/** Las cuentas de una operación y un nivel, listas para el motor de ejercicios. */
export function accountsContent(op: Operation, level: Level, method: SubtractionMethod) {
  const common = {
    series: (seed: number) => accountSeries(op, level, method, seed),
    prompt: () => OPERATION_NAMES[op].prompt,
  }
  if (op === 'division') {
    return defineExercises<AccountExercise, DivisionAnswer>({
      ...common,
      check: checkDivision,
      solve: explainDivision,
      Exercise: BoxDivision,
    })
  }
  return defineExercises<AccountExercise, string[]>({
    ...common,
    check: checkAccount,
    solve: (exercise) => explainAccount(exercise, exercise.method),
    Exercise: VerticalAccount,
  })
}
