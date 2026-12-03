import { describe, expect, it } from 'vitest'
import { ACHIEVEMENTS } from './achievements'
import { DEFAULT_THEME, isThemeUnlocked, THEMES, themeVariables } from './themes'

const INK = '#12284a'
const INK_SOFT = '#2c466b'
const PAPER = '#fffdf4'
const WHITE = '#ffffff'

/** Contraste WCAG entre dos colores `#rrggbb`. */
function contrast(a: string, b: string) {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

describe('temas', () => {
  it('tiene las cuatro estaciones libres y un tema por cada logro secreto', () => {
    expect(THEMES.filter((t) => !t.achievement).map((t) => t.id)).toEqual(['winter', 'spring', 'summer', 'autumn'])
    expect(THEMES.flatMap((t) => t.achievement ?? [])).toEqual(ACHIEVEMENTS.filter((a) => a.secret).map((a) => a.id))
    expect(new Set(THEMES.map((t) => t.id)).size).toBe(THEMES.length)
  })

  it.each(THEMES)('$name se lee bien (WCAG AA)', ({ palette: p }) => {
    const pairs: [string, string][] = [
      [INK, p.page],
      [INK_SOFT, p.page],
      [INK, p.pageSoft],
      [INK, p.waterTint],
      [INK, p.sun],
      [INK, p.sunSoft],
      [WHITE, p.water],
      [WHITE, p.waterDeep],
      [WHITE, p.waterHover],
      [p.waterSoft, p.water],
      [WHITE, p.accent],
      [p.accent, PAPER],
      [p.water, PAPER],
      ...p.tints.map((t): [string, string] => [WHITE, t]),
    ]
    for (const [a, b] of pairs) expect(contrast(a, b), `${a} sobre ${b}`).toBeGreaterThanOrEqual(4.5)
  })

  it('el tema secreto solo se abre con su logro', () => {
    const galaxy = THEMES.find((t) => t.id === 'galaxy')!
    expect(isThemeUnlocked(galaxy, {})).toBe(false)
    expect(isThemeUnlocked(galaxy, { 'subtraction-500': {} })).toBe(true)
    expect(isThemeUnlocked(DEFAULT_THEME, {})).toBe(true)
  })

  it('da las variables CSS con sus nombres', () => {
    const variables = themeVariables(DEFAULT_THEME)
    expect(variables).toMatchObject({ '--water-deep': '#0b3d66', '--tint-5': '#c7307e' })
    expect(variables['--pattern']).toMatch(/^url\("data:image\/svg\+xml,/)
  })
})
