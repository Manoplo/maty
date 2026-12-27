import { FigureRow } from '../../../../componentes/figure-row/figure-row'

export function RelationScene() {
  return (
    <FigureRow
      items={[
        { name: 'Paralelas', figure: { type: 'relation', relation: 'paralelas', crossing: 90 } },
        { name: 'Secantes', figure: { type: 'relation', relation: 'secantes', crossing: 50 } },
        { name: 'Perpendiculares', figure: { type: 'relation', relation: 'perpendiculares', crossing: 90 } },
      ]}
    />
  )
}
