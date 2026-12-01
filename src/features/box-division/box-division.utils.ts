import { wrongParts, type DivisionAnswer } from '../../data/divide'
import type { Account } from '../../data/generate-accounts'

/** Un resto demasiado grande es el error que más conviene explicar. */
export function checkDivision(account: Account, answer: DivisionAnswer) {
  const wrong = wrongParts(account, answer)
  if (wrong.length === 0) return { correct: true }
  if (Number(answer.remainder) >= account.b) {
    return { correct: false, hint: `El resto tiene que ser menor que ${account.b}.` }
  }
  const names = { quotient: 'el cociente', remainder: 'el resto' }
  return { correct: false, hint: `Casi. Revisa ${wrong.map((part) => names[part]).join(' y ')}.` }
}
