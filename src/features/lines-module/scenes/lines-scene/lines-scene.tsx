import { FigureRow } from '../../../../componentes/figure-row/figure-row'

export function LinesScene() {
  return (
    <FigureRow
      items={[
        { name: 'Recta', figure: { type: 'line-kind', kind: 'recta' } },
        { name: 'Semirrecta', figure: { type: 'line-kind', kind: 'semirrecta' } },
        { name: 'Segmento', figure: { type: 'line-kind', kind: 'segmento' } },
      ]}
    />
  )
}
