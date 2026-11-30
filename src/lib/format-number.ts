/** Nombres de las posiciones, de izquierda a derecha, para números de hasta cuatro cifras. */
export const PLACES = ['millares', 'centenas', 'decenas', 'unidades'] as const

/** Con punto de millar, como se escribe en el colegio: 3.425. */
export const formatNumber = (n: number) =>
  n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : String(n)

/** Las cuatro cifras `[millares, centenas, decenas, unidades]`. */
export const digitsOf = (n: number) => [1000, 100, 10, 1].map((place) => Math.floor(n / place) % 10)

/** 3045 → [3000, 40, 5]. */
export const partsOf = (n: number) =>
  digitsOf(n)
    .map((digit, i) => digit * 10 ** (3 - i))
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

/** Cómo se lee un número entre 0 y 9.999. */
export function numberToWords(n: number): string {
  if (n < 1000) return belowThousand(n)
  const thousands = Math.floor(n / 1000)
  return [thousands > 1 && SMALL[thousands], 'mil', n % 1000 && belowThousand(n % 1000)].filter(Boolean).join(' ')
}
