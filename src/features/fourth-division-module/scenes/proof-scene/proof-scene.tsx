import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ProofScene() {
  return (
    <SceneLines
      lines={[
        { content: '47 : 5 = 9, resto 2' },
        { content: 'Divisor × cociente + resto', note: true },
        { content: <>5 × 9 + 2 = 45 + 2 = <mark>47</mark></> },
        { content: 'Sale el dividendo: ¡está bien!', note: true },
      ]}
    />
  )
}
