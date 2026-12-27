import { FigureRow } from '../../../../componentes/figure-row/figure-row'

export function ShapesScene() {
  return (
    <FigureRow
      items={[
        { name: 'Recta', figure: { type: 'shape', shape: 'recta' } },
        { name: 'Curva', figure: { type: 'shape', shape: 'curva' } },
        { name: 'Poligonal', figure: { type: 'shape', shape: 'poligonal' } },
      ]}
    />
  )
}
