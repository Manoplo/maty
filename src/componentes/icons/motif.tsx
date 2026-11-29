import { PixelSprite } from '../pixel-sprite/pixel-sprite'
import { PIXEL_MOTIFS } from './motif.utils'

export function Motif({ index }: { index: number }) {
  return (
    <PixelSprite
      rows={PIXEL_MOTIFS[index % PIXEL_MOTIFS.length]}
      palette={{ '#': '#ffffff' }}
      className="motif"
    />
  )
}
