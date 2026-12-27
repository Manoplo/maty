import { Fraction } from '../../../../componentes/fraction/fraction'
import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function FractionScene() {
  return (
    <SceneLines
      lines={[
        { content: <><Fraction value={{ top: 3, bottom: 10 }} /> = 0,3</> },
        { content: 'Tres décimas', note: true },
        { content: <><Fraction value={{ top: 35, bottom: 100 }} /> = 0,35</> },
        { content: 'Treinta y cinco centésimas', note: true },
      ]}
      pace={1.1}
    />
  )
}
