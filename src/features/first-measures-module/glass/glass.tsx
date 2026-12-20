import './glass.css'

/** Un vaso con agua hasta `level` de 10 rayas. */
export function Glass({ level, secret = false }: { level: number; secret?: boolean }) {
  return (
    <svg className="glass" viewBox="0 0 60 80" role="img" aria-label={secret ? 'Un vaso con agua' : `Un vaso con agua hasta la raya ${level}`}>
      <rect className="water" x="8" y={72 - level * 6} width="44" height={level * 6} />
      <path className="outline" d="M6 6 L12 74 H48 L54 6" />
    </svg>
  )
}
