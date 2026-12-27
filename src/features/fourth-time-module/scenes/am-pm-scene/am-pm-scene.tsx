import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function AmPmScene() {
  return (
    <SceneLines
      lines={[
        { content: '00:00 → 11:59: a. m.', note: true },
        { content: '12:00 → 23:59: p. m.', note: true },
        { content: <>15:20 − 12 = 3:20 → <mark>3:20 p. m.</mark></> },
        { content: <>9:05 → <mark>9:05 a. m.</mark></> },
      ]}
      pace={1.2}
    />
  )
}
