import { describe, expect, it } from 'vitest'
import { MATY_PALETTE, matyRows } from '../maty/maty.utils'
import { PIXEL_MOTIFS } from '../icons/motif.utils'
import { mirror, toRuns } from './pixel-sprite.utils'

describe('mirror', () => {
  it('completa cada fila con su reflejo', () => {
    expect(mirror(['ab.', '..c'])).toEqual(['ab..ba', '..cc..'])
  })
})

describe('toRuns', () => {
  it('agrupa píxeles contiguos y omite los transparentes', () => {
    expect(toRuns(['.aab'])).toEqual([
      { x: 1, y: 0, width: 2, key: 'a' },
      { x: 3, y: 0, width: 1, key: 'b' },
    ])
  })
})

describe('sprites', () => {
  it.each(['idle', 'happy'] as const)('Maty (%s) es rectangular y solo usa colores de la paleta', (mood) => {
    const rows = matyRows(mood)
    expect(new Set(rows.map((r) => r.length))).toEqual(new Set([24]))
    for (const key of rows.join('').replaceAll('.', '')) expect(MATY_PALETTE).toHaveProperty(key)
  })

  it('los motivos son de 8 por 8', () => {
    for (const motif of PIXEL_MOTIFS) {
      expect(motif).toHaveLength(8)
      for (const row of motif) expect(row).toMatch(/^[.#]{8}$/)
    }
  })
})
