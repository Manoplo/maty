import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function PolygonsScene() {
  return (
    <SceneLines
      lines={[
        { content: <>Prisma: 2 bases + <mark>rectángulos</mark></> },
        { content: 'El cubo: seis cuadrados', note: true },
        { content: <>Pirámide: 1 base + <mark>triángulos</mark></> },
        { content: 'Las bases pueden ser triángulos, cuadrados, pentágonos…', note: true },
      ]}
      pace={1.2}
    />
  )
}
