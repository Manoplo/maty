/** El punto a `radius` del centro (100, 100) con el ángulo medido como en clase: 0° a la derecha y hacia arriba. */
export function polar(degrees: number, radius: number): [number, number] {
  const radians = (degrees * Math.PI) / 180
  const round = (n: number) => Math.round(n * 100) / 100
  return [round(100 + radius * Math.cos(radians)), round(100 - radius * Math.sin(radians))]
}
