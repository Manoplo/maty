import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function EquivalenceScene() {
  return (
    <SceneLines
      lines={[
        { content: <>1 € = <mark>100</mark> céntimos</> },
        { content: '50 c = 0,50 €', note: false },
        { content: <>345 c = <mark>3,45 €</mark></> },
        { content: 'Los céntimos son las centésimas de un euro', note: true },
      ]}
      pace={1.1}
    />
  )
}
