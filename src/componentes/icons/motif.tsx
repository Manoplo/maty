const PATHS = [
  'M32 6l7.4 15 16.6 2.4-12 11.7 2.8 16.5L32 43.8 17.2 51.6 20 35.1 8 23.4 24.6 21z',
  'M32 14a18 18 0 100 36 18 18 0 000-36zm0-10v8m0 40v8M4 32h8m40 0h8',
  'M12 52C12 28 28 12 54 10c0 26-16 42-40 42zM12 52l22-22',
  'M36 4L14 36h14l-4 24 26-34H36z',
  'M32 6C22 22 14 30 14 40a18 18 0 0036 0c0-10-8-18-18-34z',
  'M16 58V6l34 12-34 12',
]

export function Motif({ index }: { index: number }) {
  return (
    <svg className="motif" viewBox="0 0 64 64" aria-hidden="true">
      <path d={PATHS[index % PATHS.length]} />
    </svg>
  )
}
