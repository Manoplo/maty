import type { Look } from '../../data/rewards.ts'
import { lookTop } from '../maty/maty.utils.ts'

/** Encuadre cuadrado en el que Maty entra con el sombrero que lleve. */
export function photoViewBox(look: Look) {
  const top = lookTop(look) - 1
  const bottom = 20
  const size = Math.max(26, bottom - top)
  return `${12 - size / 2} ${(top + bottom - size) / 2} ${size} ${size}`
}
