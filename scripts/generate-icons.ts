// Genera los iconos de la PWA a partir del sprite de Maty: `pnpm icons`.
import { writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'
import { MATY_PALETTE, matyRows } from '../src/componentes/maty/maty.utils.ts'
import { toRuns } from '../src/componentes/pixel-sprite/pixel-sprite.utils.ts'

const BACKGROUND = '#c4ecef'
const rows = matyRows('idle')
const runs = toRuns(rows)
const width = rows[0].length
const height = rows.length

const rgba = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).concat(255)

function chunk(type: string, data: Buffer) {
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc32(body), body.length + 4)
  return out
}

/** `fill` es la parte del ancho que ocupa Maty; el píxel siempre mide un número entero. */
function png(size: number, fill: number) {
  const scale = Math.floor((size * fill) / width)
  const left = Math.floor((size - width * scale) / 2)
  const top = Math.floor((size - height * scale) / 2)
  // Cada línea empieza con un byte de filtro (0).
  const stride = size * 4 + 1
  const pixels = Buffer.alloc(stride * size)
  const paint = (x: number, y: number, w: number, h: number, color: number[]) => {
    for (let row = y; row < y + h; row++) {
      for (let col = x; col < x + w; col++) pixels.set(color, row * stride + 1 + col * 4)
    }
  }
  paint(0, 0, size, size, rgba(BACKGROUND))
  for (const run of runs) {
    paint(left + run.x * scale, top + run.y * scale, run.width * scale, scale, rgba(MATY_PALETTE[run.key]))
  }

  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.set([8, 6, 0, 0, 0], 8) // 8 bits por canal, RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(pixels, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const favicon = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${(height - width) / 2} ${width} ${width}" shape-rendering="crispEdges">`,
  ...runs.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="1" fill="${MATY_PALETTE[r.key]}"/>`),
  '</svg>',
  '',
].join('\n')

const out = (name: string, content: string | Buffer) =>
  writeFileSync(new URL(`../public/${name}`, import.meta.url), content)

out('favicon.svg', favicon)
out('apple-touch-icon.png', png(180, 0.86))
out('icon-192.png', png(192, 0.86))
out('icon-512.png', png(512, 0.86))
// El icono recortable deja a Maty dentro del círculo seguro central.
out('icon-maskable-512.png', png(512, 0.62))
