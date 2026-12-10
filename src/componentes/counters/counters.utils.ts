export type Thing = 'fish' | 'star' | 'apple'

export const THINGS: Thing[] = ['fish', 'star', 'apple']

export const THING_NAMES: Record<Thing, { one: string; many: string; gender: 'm' | 'f' }> = {
  fish: { one: 'pez', many: 'peces', gender: 'm' },
  star: { one: 'estrella', many: 'estrellas', gender: 'f' },
  apple: { one: 'manzana', many: 'manzanas', gender: 'f' },
}

export const THING_ART: Record<Thing, { rows: string[]; palette: Record<string, string> }> = {
  fish: {
    rows: ['...###....#', '.##ooo#..##', '#oo#ooo##o#', '#ooooooooo#', '.##ooo#..##', '...###....#'],
    palette: { '#': '#12284a', o: '#f28c28' },
  },
  star: {
    rows: [
      '.....#.....', '....#o#....', '####ooo####', '.#ooooooo#.',
      '..#ooooo#..', '..#oo#oo#..', '.#o#...#o#.', '.##.....##.',
    ],
    palette: { '#': '#12284a', o: '#ffd23f' },
  },
  apple: {
    rows: [
      '.....#.gg..', '.....#gg...', '..###.###..', '.#ooo#ooo#.',
      '#owoooooo#.', '#ooooooooo#', '.#ooooooo#.', '..###.###..',
    ],
    palette: { '#': '#12284a', o: '#cf3322', g: '#167f45', w: '#fffdf4' },
  },
}
