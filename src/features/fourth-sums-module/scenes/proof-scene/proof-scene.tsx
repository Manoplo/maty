import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ProofScene() {
  return (
    <SceneLines
      label="Para comprobar 52.314 menos 28.769 igual a 23.545, se suma 23.545 y 28.769: sale 52.314"
      lines={[
        { content: <>
          <mark>52.314</mark> − 28.769 = 23.545
        </> },
        { content: 'Se comprueba sumando:', note: true },
        { content: <>23.545 + 28.769 = <mark>52.314</mark></> },
        { content: 'Sale el número de arriba: ¡está bien!', note: true },
      ]}
    />
  )
}
