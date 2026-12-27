const point = (turn: number) => {
  const angle = turn * 2 * Math.PI
  return [100 + 90 * Math.sin(angle), 100 - 90 * Math.cos(angle)].map((n) => Math.round(n * 100) / 100).join(' ')
}

/** El trozo `index` de una pizza partida en `parts`, empezando arriba. */
export const slicePath = (index: number, parts: number) =>
  `M100 100L${point(index / parts)}A90 90 0 0 1 ${point((index + 1) / parts)}Z`
