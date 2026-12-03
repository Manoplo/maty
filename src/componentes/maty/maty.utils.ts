import { findReward, type Art, type Look } from '../../data/rewards.ts'
import { mirror } from '../pixel-sprite/pixel-sprite.utils.ts'

export type Mood = 'idle' | 'happy'

export const MATY_PALETTE: Record<string, string> = {
  o: '#4a1f4f', // contorno
  p: '#ffa3c4', // piel
  l: '#ffdbe8', // barriga
  d: '#e23d7c', // branquias
  b: '#ff709f', // mofletes
  e: '#241030', // ojos
  w: '#ffffff', // brillo
  m: '#4a1f4f', // boca
}

// Mitad izquierda del ajolote; la derecha se obtiene reflejándola.
const IDLE = [
  '..oo........',
  '.oddo...oooo',
  '.oddo.oopppp',
  '..oddopppppp',
  '...opppppppp',
  'oooopppppppp',
  'oddddppweppp',
  'oooopppeeppp',
  '...obbpppppp',
  '..oddppppmpp',
  '.oddooppppmm',
  '.oo...oooooo',
  '......opplll',
  '....ooppplll',
  '....opopllll',
  '.....oopplll',
  '......opplll',
  '......opppoo',
  '.......ooo..',
]

const HAPPY_ROWS: Record<number, string> = {
  6: 'oddddppepppp',
  7: 'ooooppepeppp',
  9: '..oddppppmmm',
  10: '.oddoopppmdd',
}

export function matyRows(mood: Mood): string[] {
  const half = mood === 'happy' ? IDLE.map((row, i) => HAPPY_ROWS[i] ?? row) : IDLE
  return mirror(half)
}

/** Los colores de Maty con el aspecto puesto. */
export function lookPalette(look: Look): Record<string, string> {
  const reward = findReward(look.color)
  return reward?.kind === 'color' ? { ...MATY_PALETTE, ...reward.palette } : MATY_PALETTE
}

/** Los complementos puestos, en orden de dibujo. */
export const lookArt = (look: Look): Art[] =>
  [look.neck, look.face, look.head].flatMap((id) => {
    const reward = findReward(id)
    return reward && 'art' in reward ? [reward.art] : []
  })

/** La primera fila que ocupa el dibujo: los sombreros quedan por encima de la 0. */
export const lookTop = (look: Look) => Math.min(0, ...lookArt(look).map((art) => art.y))
