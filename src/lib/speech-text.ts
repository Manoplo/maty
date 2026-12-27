/** Las unidades abreviadas, en singular y plural. */
const UNITS: Record<string, [string, string]> = {
  km: ['kilómetro', 'kilómetros'],
  hm: ['hectómetro', 'hectómetros'],
  dam: ['decámetro', 'decámetros'],
  m: ['metro', 'metros'],
  dm: ['decímetro', 'decímetros'],
  cm: ['centímetro', 'centímetros'],
  mm: ['milímetro', 'milímetros'],
  kl: ['kilolitro', 'kilolitros'],
  hl: ['hectolitro', 'hectolitros'],
  dal: ['decalitro', 'decalitros'],
  l: ['litro', 'litros'],
  dl: ['decilitro', 'decilitros'],
  cl: ['centilitro', 'centilitros'],
  ml: ['mililitro', 'mililitros'],
  hg: ['hectogramo', 'hectogramos'],
  dag: ['decagramo', 'decagramos'],
  dg: ['decigramo', 'decigramos'],
  cg: ['centigramo', 'centigramos'],
  mg: ['miligramo', 'miligramos'],
  kg: ['kilogramo', 'kilogramos'],
  g: ['gramo', 'gramos'],
  h: ['hora', 'horas'],
  min: ['minuto', 'minutos'],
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
  [/▢/g, ' un hueco '],
  [/\ba\. m\./g, ' de la mañana'],
  [/\bp\. m\./g, ' de la tarde'],
  // Con espacios es una división; sin ellos, una hora (2:35).
  [/ : /g, ' entre '],
]

// Una cantidad (con coma decimal) seguida de una unidad; «cm²» son centímetros cuadrados.
const AMOUNT = /(?<![\d,])(\d+(?:,\d+)?) ?(min|km|hm|dam|dal|dag|dm|cm|mm|kl|hl|dl|cl|ml|kg|hg|dg|cg|mg|m|l|g|h|c|€)(²?)(?![\p{L}\d])/gu

/** El texto tal y como hay que decirlo: signos y unidades con palabras. */
export function toSpeech(text: string) {
  const plain = text
    // El punto de millar se quita para que no se lea como una pausa.
    .replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1')
    .replace(AMOUNT, (_, n: string, unit: string, square: string) => {
      const [one, many] = UNITS[unit]
      const name = n === '1' ? `un ${one}` : `${n} ${many}`
      return square ? `${name} cuadrado${n === '1' ? '' : 's'}` : name
    })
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
