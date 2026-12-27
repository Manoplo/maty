import { FigureRow } from '../../../../componentes/figure-row/figure-row'

export function RelationsScene() {
  return (
    <FigureRow
      items={[
        { name: 'Paralelas', figure: { type: 'relation', relation: 'paralelas', crossing: 0 } },
        { name: 'Secantes', figure: { type: 'relation', relation: 'secantes', crossing: 45 } },
        { name: 'Perpendiculares', figure: { type: 'relation', relation: 'perpendiculares', crossing: 90 } },
      ]}
    />
  )
}
