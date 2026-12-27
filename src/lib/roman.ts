const PARTS: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

/** 1 → «I», 14 → «XIV», 2024 → «MMXXIV». Vale de 1 a 3.999. */
export function toRoman(n: number): string {
  let rest = n
  let text = ''
  for (const [value, symbol] of PARTS) {
    while (rest >= value) {
      text += symbol
      rest -= value
    }
  }
  return text
}
