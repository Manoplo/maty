import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function CompareScene() {
  return (
    <SceneLines
      lines={[
        { content: '2 km o 1.500 m' },
        { content: 'Todo a metros: 2 km = 2.000 m', note: true },
        { content: <>2.000 m <mark>&gt;</mark> 1.500 m</> },
        { content: 'Con más cifras no siempre es más largo: depende de la unidad', note: true },
      ]}
      pace={1.2}
    />
  )
}
