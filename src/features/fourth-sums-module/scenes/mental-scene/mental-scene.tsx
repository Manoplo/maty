import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function MentalScene() {
  return (
    <SceneLines
      lines={[
        { content: '47.800 − 3.000' },
        { content: 'Son 47 millares menos 3 millares', note: true },
        { content: <><mark>44</mark>.800</> },
        { content: 'Solo cambian los millares: las centenas, decenas y unidades se quedan igual.', note: true },
      ]}
    />
  )
}
