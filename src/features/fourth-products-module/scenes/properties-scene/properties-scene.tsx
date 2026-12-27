import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function PropertiesScene() {
  return (
    <SceneLines
      lines={[
        { content: '7 × 4 = 4 × 7' },
        { content: 'Conmutativa: el orden no importa', note: true },
        { content: '(2 × 3) × 5 = 2 × (3 × 5)' },
        { content: 'Asociativa: agrupa como quieras', note: true },
        { content: <>7 × 24 = 7 × 20 + 7 × 4 = 140 + 28 = <mark>168</mark></> },
        { content: 'Distributiva: reparte la multiplicación entre los sumandos', note: true },
      ]}
      pace={1.1}
    />
  )
}
