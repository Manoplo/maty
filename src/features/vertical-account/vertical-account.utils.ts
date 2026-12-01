/** El número tal como se escribió en las casillas (de unidades en adelante); `_` es un hueco. */
export const writtenNumber = (digits: string[]) =>
  digits
    .map((digit) => digit || '_')
    .reverse()
    .join('')
    .replace(/^_+/, '')
