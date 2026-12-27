/** Nombres de las posiciones, de izquierda a derecha, para números de hasta cuatro cifras. */
export const PLACES = ['millares', 'centenas', 'decenas', 'unidades'] as const

/** Lo mismo para números de cinco cifras. */
export const PLACES_FIVE = ['decenas de millar', 'millares', 'centenas', 'decenas', 'unidades'] as const

/** Con punto de millar (3.425). Vale hasta 999.999. */
export const formatNumber = (n: number) =>
  n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : String(n)

/** Las cuatro cifras `[millares, centenas, decenas, unidades]`; con `size` 5, también las decenas de millar. */
export const digitsOf = (n: number, size = 4) =>
  Array.from({ length: size }, (_, i) => Math.floor(n / 10 ** (size - 1 - i)) % 10)

/** 3045 → [3000, 40, 5]. */
export const partsOf = (n: number, size = 4) =>
  digitsOf(n, size)
    .map((digit, i) => digit * 10 ** (size - 1 - i))
    .filter(Boolean)

const SMALL = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete',
  'veintiocho', 'veintinueve',
]
const TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
const HUNDREDS = [
  '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos',
  'ochocientos', 'novecientos',
]

function belowThousand(n: number): string {
  if (n === 100) return 'cien'
  if (n >= 100) return [HUNDREDS[Math.floor(n / 100)], n % 100 && belowThousand(n % 100)].filter(Boolean).join(' ')
  if (n < 30) return SMALL[n]
  return [TENS[Math.floor(n / 10)], n % 10 && SMALL[n % 10]].filter(Boolean).join(' y ')
}

/** Delante de «mil», «uno» se queda en «un» y «veintiuno» en «veintiún». */
const beforeThousand = (words: string) => words.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un')

/** Cómo se lee un número entre 0 y 999.999. */
export function numberToWords(n: number): string {
  if (n < 1000) return belowThousand(n)
  const thousands = Math.floor(n / 1000)
  const head = thousands === 1 ? '' : beforeThousand(belowThousand(thousands))
  return [head, 'mil', n % 1000 && belowThousand(n % 1000)].filter(Boolean).join(' ')
}
