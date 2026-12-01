import { columnName, wrongColumns, type Account } from '../../data/generate-accounts'

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : items[0]

/** El número tal como se escribió en las casillas (de unidades en adelante); `_` es un hueco. */
export const writtenNumber = (digits: string[]) =>
  digits
    .map((digit) => digit || '_')
    .reverse()
    .join('')
    .replace(/^_+/, '')

/** Se corrige al terminar la cuenta y se señalan las columnas mal, de derecha a izquierda. */
export function checkAccount(account: Account, answer: string[]) {
  const wrong = wrongColumns(account, answer)
  return wrong.length === 0
    ? { correct: true }
    : { correct: false, hint: `Casi. Revisa ${list(wrong.map(columnName))}.` }
}
