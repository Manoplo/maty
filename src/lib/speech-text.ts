/** Las unidades abreviadas, en singular y plural. */
const UNITS: Record<string, [string, string]> = {
  km: ['kilómetro', 'kilómetros'],
  m: ['metro', 'metros'],
  cm: ['centímetro', 'centímetros'],
  mm: ['milímetro', 'milímetros'],
  l: ['litro', 'litros'],
  ml: ['mililitro', 'mililitros'],
  kg: ['kilogramo', 'kilogramos'],
  g: ['gramo', 'gramos'],
  c: ['céntimo', 'céntimos'],
  '€': ['euro', 'euros'],
}

const SIGNS: [RegExp, string][] = [
  [/×/g, ' por '],
  [/\+/g, ' más '],
  [/−/g, ' menos '],
  [/=/g, ' es igual a '],
  [/</g, ' es menor que '],
  [/>/g, ' es mayor que '],
  [/→/g, ', '],
  // Con espacios es una división; sin ellos, una hora (2:35).
  [/ : /g, ' entre '],
]

const AMOUNT = /(\d+) ?(km|cm|mm|ml|kg|m|l|g|c|€)(?![\p{L}\d])/gu

/** El texto tal y como hay que decirlo: signos y unidades con palabras. */
export function toSpeech(text: string) {
  const plain = text
    // El punto de millar se quita para que no se lea como una pausa.
    .replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1')
    .replace(AMOUNT, (_, n: string, unit: string) => (n === '1' ? `un ${UNITS[unit][0]}` : `${n} ${UNITS[unit][1]}`))
  return SIGNS.reduce((spoken, [sign, word]) => spoken.replace(sign, word), plain)
    .replace(/\s+/g, ' ')
    .trim()
}

/** Une varios trozos, con una pausa entre ellos. */
export const joinSentences = (parts: string[]) =>
  parts
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => (/[.!?…:]$/.test(part) ? part : `${part}.`))
    .join(' ')
