import { createRandom } from '../lib/random-seed.ts'

/**
 * La puerta de la zona de mayores: una multiplicación de dos cifras por dos
 * cifras, incómoda de hacer de cabeza en primaria y sin contraseñas que olvidar.
 */
export function adultQuestion(seed: number) {
  const random = createRandom(seed)
  // Sin decenas redondas, que salen de cabeza.
  const factor = (tens: number) => tens * 10 + random.int(3, 9)
  const a = factor(random.int(3, 8))
  const b = factor(random.int(1, 3))
  return { a, b, answer: a * b }
}
