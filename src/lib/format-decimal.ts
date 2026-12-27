// Los decimales se guardan en centésimas (3,45 es 345) para no usar números con coma flotante.
import { numberToWords } from './format-number'

/** 345 → «3,45»; con `places` 1, 340 → «3,4»; con 0, 300 → «3». */
export function formatDecimal(hundredths: number, places: 0 | 1 | 2 = 2): string {
  const whole = Math.floor(hundredths / 100)
  const fraction = String(hundredths % 100).padStart(2, '0').slice(0, places)
  return places === 0 ? String(whole) : `${whole},${fraction}`
}

/** Sin ceros a la derecha: 340 → «3,4» y 300 → «3». */
export const formatShort = (hundredths: number) =>
  formatDecimal(hundredths, hundredths % 100 === 0 ? 0 : hundredths % 10 === 0 ? 1 : 2)

/** «3,45» → 345. Admite un solo decimal («3,4» → 340) y ninguno («3» → 300). */
export function parseDecimal(text: string): number {
  const [whole, fraction = ''] = text.split(',')
  return Number(whole || '0') * 100 + Number(fraction.padEnd(2, '0').slice(0, 2))
}

/** «uno» → «una», «veintiuno» → «veintiuna»: para décimas y centésimas. */
const feminine = (words: string) => words.replace(/uno$/, 'una')

/** 345 → «tres unidades y cuarenta y cinco centésimas»; 340 → «tres unidades y cuatro décimas». */
export function decimalWords(hundredths: number): string {
  const whole = Math.floor(hundredths / 100)
  const fraction = hundredths % 100
  const unit = whole === 1 ? 'una unidad' : `${numberToWords(whole)} unidades`
  if (fraction === 0) return unit
  const tenths = fraction % 10 === 0
  const count = tenths ? fraction / 10 : fraction
  const name = tenths ? (count === 1 ? 'décima' : 'décimas') : count === 1 ? 'centésima' : 'centésimas'
  const part = `${feminine(numberToWords(count))} ${name}`
  return whole === 0 ? part : `${unit} y ${part}`
}
