export interface Run {
  x: number
  y: number
  width: number
  key: string
}

/** Refleja cada fila para completar un sprite simétrico a partir de su mitad izquierda. */
export function mirror(half: string[]): string[] {
  return half.map((row) => row + [...row].reverse().join(''))
}

/** Agrupa los píxeles contiguos del mismo color en tramos horizontales. '.' es transparente. */
export function toRuns(rows: string[]): Run[] {
  const runs: Run[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const key = row[x]
      let end = x + 1
      while (end < row.length && row[end] === key) end++
      if (key !== '.') runs.push({ x, y, width: end - x, key })
      x = end
    }
  })
  return runs
}
