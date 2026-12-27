import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function TwoDigitsScene() {
  return (
    <SceneLines
      lines={[
        { content: '346 × 27' },
        { content: 'Primero por las unidades: 346 × 7', note: true },
        { content: '2.422' },
        { content: 'Después por las decenas: 346 × 2, un lugar a la izquierda', note: true },
        { content: '6.920' },
        { content: <>2.422 + 6.920 = <mark>9.342</mark></> },
      ]}
      pace={1.2}
    />
  )
}
