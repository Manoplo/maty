import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ParenScene() {
  return (
    <SceneLines
      lines={[
        { content: <>12.000 − (<mark>5.000 + 2.000</mark>)</> },
        { content: 'Primero, lo de dentro del paréntesis', note: true },
        { content: <>12.000 − <mark>7.000</mark> = 5.000</> },
        { content: 'Al sumar se puede agrupar como quieras:', note: true },
        { content: '(3.500 + 500) + 2.000 = 3.500 + (500 + 2.000)' },
      ]}
    />
  )
}
