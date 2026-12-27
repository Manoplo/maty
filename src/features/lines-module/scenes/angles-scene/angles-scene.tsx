import { FigureRow } from '../../../../componentes/figure-row/figure-row'

export function AnglesScene() {
  return (
    <FigureRow
      items={[
        { name: 'Recto', figure: { type: 'angle', degrees: 90 } },
        { name: 'Agudo', figure: { type: 'angle', degrees: 45 } },
        { name: 'Obtuso', figure: { type: 'angle', degrees: 130 } },
        { name: 'Llano', figure: { type: 'angle', degrees: 180 } },
      ]}
    />
  )
}
