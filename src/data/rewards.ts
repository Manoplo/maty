// Las recompensas: lo que cambia el aspecto de Maty y la foto del perfil.

export const SLOTS = ['color', 'face', 'head', 'neck', 'background'] as const
export type Slot = (typeof SLOTS)[number]

/** Cómo va Maty en un perfil. `null` deja la pieza de siempre. */
export type Look = Record<Slot, string | null> & {
  /** La foto del perfil es Maty en lugar de la inicial. */
  photo: boolean
}

export const DEFAULT_LOOK: Look = { photo: false, color: null, face: null, head: null, neck: null, background: null }

/** Un complemento dibujado sobre el sprite de Maty, desde la casilla (`x`, `y`). */
export interface Art {
  x: number
  y: number
  rows: string[]
  palette: Record<string, string>
}

export type Reward = { id: string; name: string } & (
  | { kind: 'photo' }
  /** `palette` sustituye colores del sprite de Maty. */
  | { kind: 'color'; palette: Record<string, string> }
  | { kind: 'face' | 'head' | 'neck'; art: Art }
  | { kind: 'background'; css: string }
)

const color = (id: string, name: string, palette: Record<string, string>): Reward => ({
  id: `color-${id}`,
  name,
  kind: 'color',
  palette,
})

const wear = (kind: 'face' | 'head' | 'neck', id: string, name: string, art: Art): Reward => ({
  id: `${kind}-${id}`,
  name,
  kind,
  art,
})

const background = (id: string, name: string, css: string): Reward => ({
  id: `background-${id}`,
  name,
  kind: 'background',
  css,
})

/** Cuadraditos sueltos (estrellas, copos) sobre un fondo liso. */
const dots = (dot: string, base: string) =>
  [
    [12, 14],
    [78, 8],
    [90, 46],
    [6, 62],
    [48, 4],
    [70, 82],
    [22, 90],
  ]
    .map(([x, y]) => `linear-gradient(${dot} 0 0) ${x}% ${y}% / 7% 7% no-repeat`)
    .concat(base)
    .join(', ')

const K = '#241030'

export const REWARDS: Reward[] = [
  { id: 'photo-maty', name: 'Foto de Maty', kind: 'photo' },

  color('yellow', 'Maty amarillo', { p: '#ffd84d', l: '#fff3b0', d: '#f08c00', b: '#ffab40', o: '#5c3a00', m: '#5c3a00' }),
  color('chocolate', 'Maty chocolate', { p: '#b9825a', l: '#e8cdb0', d: '#7a4a2c', b: '#d98a6a', o: '#331b0c', m: '#331b0c' }),
  color('green', 'Maty verde', { p: '#8fdc8a', l: '#d9f7d2', d: '#2f9e56', b: '#5cc47a', o: '#0f3d24', m: '#0f3d24' }),
  color('blue', 'Maty azul', { p: '#8fc9ff', l: '#dcefff', d: '#2f6fd0', b: '#6aa8f0', o: '#0f2a52', m: '#0f2a52' }),
  color('violet', 'Maty morado', { p: '#c3a6ff', l: '#ece1ff', d: '#7a47d6', b: '#a67df0', o: '#2c1260', m: '#2c1260' }),
  color('orange', 'Maty naranja', { p: '#ffab6b', l: '#ffdfc4', d: '#e0561b', b: '#ff8142', o: '#5a2306', m: '#5a2306' }),
  color('gold', 'Maty de oro', { p: '#f5bd1f', l: '#fff0a8', d: '#fffbe6', b: '#e08e00', o: '#6b4300', m: '#6b4300' }),
  color('galaxy', 'Maty galaxia', { p: '#4b3a9e', l: '#8a78d8', d: '#39d3e6', b: '#d96bd0', o: '#120a33', m: '#ffffff', e: '#fff27a' }),
  color('fire', 'Maty de fuego', { p: '#ff6a3d', l: '#ffd23f', d: '#c61a09', b: '#ffb02e', o: '#4a0d00', m: '#4a0d00' }),
  color('ghost', 'Maty fantasma', { p: '#e8f4ff', l: '#ffffff', d: '#9fc6e8', b: '#c9d9ff', o: '#4a6a8a', m: '#4a6a8a', e: '#1d3350' }),

  wear('face', 'sunglasses', 'Gafas de sol', {
    x: 5,
    y: 6,
    palette: { k: '#1a1030', g: '#9fd8ff' },
    rows: ['kkkkkkkkkkkkkk', '.kgkkk..kgkkk.', '..kkk....kkk..'],
  }),
  wear('face', 'round', 'Gafas redondas', {
    x: 6,
    y: 5,
    palette: { k: '#7a4a00' },
    rows: ['.kk......kk.', 'k..kkkkkk..k', 'k..k....k..k', '.kk......kk.'],
  }),
  wear('face', 'heart', 'Gafas de corazón', {
    x: 5,
    y: 5,
    palette: { r: '#d3123f', w: '#ffd0dc' },
    rows: ['..r.r....r.r..', '.rwrrrrrrwrrr.', '..rrr....rrr..', '...r......r...'],
  }),
  wear('face', 'diving', 'Gafas de buceo', {
    x: 5,
    y: 5,
    palette: { k: '#e08e00', a: '#7fd8f077', w: '#ffffffcc' },
    rows: ['kkkkkkkkkkkkkk', 'kwaaaakkwaaaak', 'kaaaaakkaaaaak', 'kkkkkk..kkkkkk'],
  }),

  wear('head', 'crown', 'Corona', {
    x: 7,
    y: -3,
    palette: { k: '#6b4300', y: '#ffd23f', r: '#cf3322' },
    rows: ['k...kk...k', 'kk.kyyk.kk', 'kykyyyykyk', 'kyyyyyyyyk', 'kyyryyryyk', 'kkkkkkkkkk'],
  }),
  wear('head', 'cap', 'Gorra', {
    x: 6,
    y: -2,
    palette: { k: K, c: '#cf3322', w: '#ffffff' },
    rows: ['....kkkk......', '..kkcccckk....', '.kccccwwcck...', '.kcccccccckkkk', '.kkkkkkkkkkkkk'],
  }),
  wear('head', 'flower', 'Flor', {
    x: 13,
    y: -1,
    palette: { f: '#ffffff', y: '#ffb800' },
    rows: ['.f.f.', 'fffff', '.fyf.', 'fffff', '.f.f.'],
  }),
  wear('head', 'party', 'Gorro de fiesta', {
    x: 8,
    y: -5,
    palette: { k: K, y: '#ffd23f', a: '#0e86d4', b: '#e8479a' },
    rows: ['...yy...', '...kk...', '..kaak..', '..kbbk..', '.kaaaak.', '.kbbbbk.', 'kaaaaaak', 'kkkkkkkk'],
  }),
  wear('head', 'bow', 'Lazo', {
    x: 13,
    y: -1,
    palette: { k: K, r: '#e4402f' },
    rows: ['kk...kk', 'krk.krk', 'krrkrrk', 'krk.krk', 'kk...kk'],
  }),
  wear('head', 'wizard', 'Sombrero de mago', {
    x: 5,
    y: -6,
    palette: { k: K, v: '#5b3fd9', y: '#ffd23f' },
    rows: [
      '......kk......',
      '.....kvvk.....',
      '.....kvyk.....',
      '....kvvvvk....',
      '....kyvvvk....',
      '...kvvvvyvk...',
      '...kvvvvvvk...',
      '.kkyyyyyyyykk.',
      'kkkkkkkkkkkkkk',
    ],
  }),
  wear('head', 'pirate', 'Sombrero pirata', {
    x: 4,
    y: -3,
    palette: { k: K, w: '#ffffff', y: '#ffd23f' },
    rows: [
      '.....kkkkkk.....',
      '....kkkkkkkk....',
      '..kkkkwwwwkkkk..',
      '.kkkkkwkkwkkkkk.',
      'kkkkkkkwwkkkkkkk',
      'kyyyyyyyyyyyyyyk',
    ],
  }),

  wear('neck', 'bowtie', 'Pajarita', {
    x: 8,
    y: 11,
    palette: { k: K, r: '#0e86d4' },
    rows: ['kk....kk', 'krkkkkrk', 'krrkkrrk', 'krkkkkrk', 'kk....kk'],
  }),
  wear('neck', 'scarf', 'Bufanda', {
    x: 5,
    y: 11,
    palette: { k: K, r: '#167f45', w: '#ffd23f' },
    rows: ['kkkkkkkkkkkkkk', 'krrwwrrwwrrwwk', 'kkkkkkkkkkkkkk', '........krrk..', '........kwwk..', '........kkkk..'],
  }),
  wear('neck', 'medal', 'Medalla', {
    x: 9,
    y: 11,
    palette: { k: '#6b4300', y: '#ffd23f', w: '#fff6d0', b: '#0a6aa8' },
    rows: ['b....b', '.b..b.', '..bb..', '.kyyk.', 'kywyyk', 'kyyyyk', '.kkkk.'],
  }),
  wear('neck', 'pearls', 'Collar de perlas', {
    x: 6,
    y: 11,
    palette: { w: '#ffffff' },
    rows: ['w..........w', '.w........w.', '..w......w..', '...ww..ww...', '.....ww.....'],
  }),

  background('meadow', 'Pradera', 'linear-gradient(#9fe0ff 60%, #3fa653 60%)'),
  background('sunset', 'Atardecer', 'linear-gradient(#5b3fd9 25%, #c7307e 25% 50%, #ff7a3d 50% 70%, #ffd23f 70% 82%, #0b3d66 82%)'),
  background('beach', 'Playa', 'linear-gradient(#7fd0f5 45%, #1f8fc4 45% 65%, #f2d58a 65%)'),
  background('night', 'Noche estrellada', dots('#ffe98a', '#14235a')),
  background('forest', 'Bosque', 'linear-gradient(90deg, #14532d 25%, #2f8a4c 25% 50%, #14532d 50% 75%, #2f8a4c 75%)'),
  background('volcano', 'Volcán', 'linear-gradient(#3a1020 40%, #a82410 40% 70%, #ff7a1a 70% 85%, #ffd23f 85%)'),
  background('snow', 'Nieve', dots('#ffffff', '#4f86b3')),
  background(
    'rainbow',
    'Arcoíris',
    'linear-gradient(#cf3322 0 16.6%, #e98a00 0 33.3%, #ffd23f 0 50%, #167f45 0 66.6%, #0a6aa8 0 83.3%, #5b3fd9 0)',
  ),
]

export const findReward = (id: string | null) => REWARDS.find((r) => r.id === id)

export const isEquipped = (look: Look, reward: Reward) =>
  reward.kind === 'photo' ? look.photo : look[reward.kind] === reward.id

/** Pone la recompensa o, si ya estaba puesta, la quita. Cada sitio admite una. */
export function toggleLook(look: Look, reward: Reward): Look {
  if (reward.kind === 'photo') return { ...look, photo: !look.photo }
  return { ...look, [reward.kind]: isEquipped(look, reward) ? null : reward.id }
}

/** Un aspecto que solo enseña esa recompensa, para su muestra. */
export const previewLook = (reward: Reward) => toggleLook(DEFAULT_LOOK, reward)
