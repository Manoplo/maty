import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function GeneralScene() {
  return (
    <SceneLines
      lines={[
        { content: 'Prisma hexagonal' },
        { content: <>Caras: 2 bases + 6 laterales = <mark>8</mark></> },
        { content: <>Vértices: 6 + 6 = <mark>12</mark></> },
        { content: <>Aristas: 6 + 6 + 6 = <mark>18</mark></> },
      ]}
      pace={1.2}
    />
  )
}
