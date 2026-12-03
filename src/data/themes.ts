// Los temas de color: fondo con sus dibujos, barra, botones y cromos.

/** Colores de un tema. `index.css` repite los de invierno para el primer pintado. */
export interface Palette {
  page: string
  pageSoft: string
  water: string
  waterDeep: string
  waterHover: string
  /** Texto secundario sobre la barra. */
  waterSoft: string
  waterTint: string
  accent: string
  sun: string
  sunSoft: string
  /** Los seis tintes de los cromos, en rotación. */
  tints: [string, string, string, string, string, string]
}

/** Un dibujo en píxel repetido por el fondo, en una baldosa de 128 × 128. */
export interface Pattern {
  path: string
  /** Cada copia: posición y color. */
  copies: [x: number, y: number, color: string][]
  opacity: number
}

export interface Theme {
  id: string
  name: string
  palette: Palette
  pattern: Pattern
  /** Logro secreto que lo desbloquea; sin él está siempre disponible. */
  achievement?: string
}

/** Las burbujas de siempre, ya colocadas en su baldosa. */
const BUBBLES =
  'M16 20h8v4h-8zM12 24h4v8h-4zM24 24h4v8h-4zM16 32h8v4h-8zM84 88h4v4h-4zM80 92h4v4h-4zM88 92h4v4h-4zM84 96h4v4h-4zM104 36h4v4h-4zM40 108h4v4h-4z'
const LEAF = 'M12 0h8v8h-4v4h-4v4h-8v-4h-4v-4h4v-4h4v-4h4zM0 16h4v4h-4z'
const MAPLE = 'M8 0h4v4h4v-4h4v8h-4v4h-4v4h-4v-4h-4v-4h-4v-4h8zM8 16h4v8h-4z'
const SUN = 'M8 0h4v4h-4zM0 8h4v4h-4zM16 8h4v4h-4zM8 16h4v4h-4zM6 6h8v8h-8z'
const COIN = 'M4 0h8v4h4v12h-4v4h-8v-4h-4v-12h4zM6 6v8h4v-8z'
const STAR = 'M8 0h4v8h8v4h-8v8h-4v-8h-8v-4h8z'
const EMBER = 'M4 0h4v4h4v8h-4v4h-4v-4h-4v-4h4z'
const GHOST = 'M4 0h12v4h4v20h-4v-4h-4v4h-4v-4h-4v4h-4v-20h4zM4 8v4h4v-4zM12 8v4h4v-4z'

/** Los mismos sitios para casi todos, para que ninguna baldosa se amontone. */
const scatter = (...colors: string[]): Pattern['copies'] =>
  [
    [12, 16],
    [80, 52],
    [32, 92],
  ].map(([x, y], i) => [x, y, colors[i % colors.length]])

export const THEMES: Theme[] = [
  {
    id: 'winter',
    name: 'Invierno',
    palette: {
      page: '#c4ecef', pageSoft: '#e4f6f7', water: '#135a8c', waterDeep: '#0b3d66', waterHover: '#072c4c',
      waterSoft: '#dff3ff', waterTint: '#cfe3f1', accent: '#b01f57', sun: '#ffd23f', sunSoft: '#ffecaa',
      tints: ['#cf3322', '#8f5a00', '#167f45', '#5b3fd9', '#0a6aa8', '#c7307e'],
    },
    pattern: { path: BUBBLES, opacity: 0.55, copies: [[0, 0, '#fff']] },
  },
  {
    id: 'spring',
    name: 'Primavera',
    palette: {
      page: '#d9f2c4', pageSoft: '#ecf9e0', water: '#216e39', waterDeep: '#124a26', waterHover: '#0c361b',
      waterSoft: '#e2f8d8', waterTint: '#d3ecd0', accent: '#a3246b', sun: '#ffd23f', sunSoft: '#ffecaa',
      tints: ['#c22f52', '#8f5a00', '#1d7a34', '#6a46c9', '#0f6e8c', '#b0368f'],
    },
    pattern: { path: LEAF, opacity: 0.32, copies: scatter('#2f8a3c', '#4fa83e', '#1f6b32') },
  },
  {
    id: 'summer',
    name: 'Verano',
    palette: {
      page: '#ffe9ae', pageSoft: '#fff4d4', water: '#086b78', waterDeep: '#054a54', waterHover: '#03363d',
      waterSoft: '#d8f8f6', waterTint: '#c6ecea', accent: '#b8321a', sun: '#ffb43a', sunSoft: '#ffdc9c',
      tints: ['#c83a12', '#946000', '#0f7a5a', '#4b4ac4', '#086b9c', '#bf2f68'],
    },
    pattern: { path: SUN, opacity: 0.5, copies: scatter('#ffb43a', '#ffffff', '#ff9d2e') },
  },
  {
    id: 'autumn',
    name: 'Otoño',
    palette: {
      page: '#f6dcbc', pageSoft: '#fbeedb', water: '#8a4312', waterDeep: '#5c2b09', waterHover: '#442006',
      waterSoft: '#ffe9d2', waterTint: '#eed7c2', accent: '#8f2440', sun: '#ffc53d', sunSoft: '#ffe3a1',
      tints: ['#a82a14', '#8a5200', '#556b14', '#6b3a8c', '#1f6070', '#9c3a5c'],
    },
    pattern: { path: MAPLE, opacity: 0.35, copies: scatter('#b5470f', '#a86a00', '#8f2416') },
  },
  {
    id: 'treasure',
    name: 'Tesoro',
    achievement: 'sum-500',
    palette: {
      page: '#f8e7a8', pageSoft: '#fcf3d2', water: '#6f5200', waterDeep: '#4a3600', waterHover: '#352700',
      waterSoft: '#fff2c4', waterTint: '#efe2b0', accent: '#8c1c4a', sun: '#ffbf1f', sunSoft: '#ffdf8a',
      tints: ['#a8231c', '#7d5a00', '#0f6b4f', '#4c359e', '#175a8c', '#96245c'],
    },
    pattern: { path: COIN, opacity: 0.45, copies: scatter('#c28a00', '#ffffff', '#a87400') },
  },
  {
    id: 'galaxy',
    name: 'Galaxia',
    achievement: 'subtraction-500',
    palette: {
      page: '#ddd3fb', pageSoft: '#eee9fd', water: '#3d2b8f', waterDeep: '#1e1352', waterHover: '#140c3a',
      waterSoft: '#e6dfff', waterTint: '#dbd5f5', accent: '#a11a7a', sun: '#ffe066', sunSoft: '#fff0b0',
      tints: ['#b3245c', '#7a4fa0', '#0d6e75', '#4a32b8', '#23509e', '#96208c'],
    },
    pattern: { path: STAR, opacity: 0.6, copies: scatter('#ffffff', '#6a4fd0', '#d96bd0') },
  },
  {
    id: 'volcano',
    name: 'Volcán',
    achievement: 'multiplication-500',
    palette: {
      page: '#ffd9c4', pageSoft: '#ffece1', water: '#8f1d10', waterDeep: '#560f08', waterHover: '#3d0a05',
      waterSoft: '#ffe3d6', waterTint: '#f8d3c8', accent: '#7a1f5c', sun: '#ffc928', sunSoft: '#ffe59a',
      tints: ['#b3200f', '#994700', '#7a3b1c', '#7d2a6b', '#4a3f6b', '#b01f4a'],
    },
    pattern: { path: EMBER, opacity: 0.4, copies: scatter('#e0451a', '#ff9d1f', '#b3200f') },
  },
  {
    id: 'ghosts',
    name: 'Fantasmas',
    achievement: 'division-500',
    palette: {
      page: '#cfd8e6', pageSoft: '#e6ebf3', water: '#42506e', waterDeep: '#262f45', waterHover: '#1a2133',
      waterSoft: '#e3eaf8', waterTint: '#d5dcea', accent: '#6b2a8c', sun: '#d9f26b', sunSoft: '#ecf8b4',
      tints: ['#8c2f45', '#6e5a1e', '#2f6b52', '#59409c', '#34588c', '#7d3478'],
    },
    pattern: { path: GHOST, opacity: 0.7, copies: [[16, 16, '#fff'], [84, 76, '#fff']] },
  },
]

export const DEFAULT_THEME = THEMES[0]

export const findTheme = (id: unknown) => THEMES.find((t) => t.id === id)

/** El tema que entrega un logro, si entrega alguno. */
export const themeOf = (achievementId: string) => THEMES.find((t) => t.achievement === achievementId)

export const isThemeUnlocked = (theme: Theme, achievements: Record<string, unknown>) =>
  !theme.achievement || theme.achievement in achievements

/** La baldosa del fondo como `url(...)` de CSS. */
export function patternUrl({ path, copies, opacity }: Pattern) {
  const shapes = copies
    .map(([x, y, color]) => `<path transform='translate(${x} ${y})' fill='${color}' fill-rule='evenodd' d='${path}'/>`)
    .join('')
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128' shape-rendering='crispEdges'><g opacity='${opacity}'>${shapes}</g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

/** Las variables CSS del tema, para la raíz del documento. */
export function themeVariables({ palette, pattern }: Theme): Record<string, string> {
  const { tints, ...colors } = palette
  return {
    ...Object.fromEntries(Object.entries(colors).map(([name, value]) => [`--${kebab(name)}`, value])),
    ...Object.fromEntries(tints.map((value, i) => [`--tint-${i}`, value])),
    '--pattern': patternUrl(pattern),
  }
}
