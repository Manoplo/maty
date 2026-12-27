import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function UnitsScene() {
  return (
    <SceneLines
      lines={[
        { content: <>1 semana = <mark>7</mark> días</> },
        { content: <>1 día = <mark>24</mark> horas</> },
        { content: <>1 hora = <mark>60</mark> minutos</> },
        { content: <>1 minuto = <mark>60</mark> segundos</> },
        { content: 'Para pasar a una unidad más pequeña, se multiplica', note: true },
      ]}
      pace={1.1}
    />
  )
}
