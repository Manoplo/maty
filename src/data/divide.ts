// La división entre una cifra: corrección y explicación paso a paso.
import type { Account } from './generate-accounts'

export interface DivisionAnswer {
  quotient: string
  remainder: string
}

export const solveDivision = ({ a, b }: Account) => ({ quotient: Math.floor(a / b), remainder: a % b })

const matches = (given: string, expected: number) => given !== '' && Number(given) === expected

/** Qué partes de la respuesta están mal. */
export function wrongParts(account: Account, answer: DivisionAnswer): (keyof DivisionAnswer)[] {
  const solution = solveDivision(account)
  return (['quotient', 'remainder'] as const).filter((part) => !matches(answer[part], solution[part]))
}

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

export interface DivisionStep {
  /** Lo que se reparte en este paso. */
  partial: number
  /** La cifra del dividendo que se baja; `null` en el primer paso. */
  brought: number | null
  digit: number
  rest: number
}

/** La división larga: una cifra del cociente por paso. */
export function divisionSteps({ a, b }: Account): DivisionStep[] {
  const figures = [...String(a)].map(Number)
  // Se cogen cifras hasta que el divisor quepa al menos una vez.
  let taken = 1
  let partial = figures[0]
  while (partial < b && taken < figures.length) partial = partial * 10 + figures[taken++]

  const steps: DivisionStep[] = [{ partial, brought: null, digit: Math.floor(partial / b), rest: partial % b }]
  for (const brought of figures.slice(taken)) {
    const next = steps[steps.length - 1].rest * 10 + brought
    steps.push({ partial: next, brought, digit: Math.floor(next / b), rest: next % b })
  }
  return steps
}

export function explainDivision(account: Account): string[] {
  const { a, b } = account
  const { quotient, remainder } = solveDivision(account)
  const steps = divisionSteps(account).map(({ partial, brought, digit, rest }) => {
    const start = brought === null ? `${partial} entre ${b}` : `Baja el ${brought}: ${partial} entre ${b}`
    return `${start}. ${b} × ${digit} = ${b * digit}, y de ${b * digit} a ${partial} van ${rest}.`
  })
  const check = remainder ? `${b} × ${quotient} + ${remainder} = ${a}` : `${b} × ${quotient} = ${a}`
  return [...steps, `Cociente ${quotient} y resto ${remainder}. Comprueba: ${check}.`]
}
