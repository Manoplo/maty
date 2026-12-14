import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import './cup.css'

const ROWS = ['#####.', '#www##', '#www#.#', '#www##', '.###..']
const PALETTE = { '#': '#12284a', w: '#1c86c4' }

export function Cup() {
  return <PixelSprite className="cup" rows={ROWS.map((row) => row.padEnd(7, '.'))} palette={PALETTE} />
}
