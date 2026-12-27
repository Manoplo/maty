import './money-pieces.css'

/**
 * Monedas y billetes. En euros, los de 5 o más son billetes; en céntimos, todos son monedas.
 * Con `mixed`, las piezas van en céntimos: de 100 en adelante son euros (y de 500, billetes).
 */
export function MoneyPieces({
  pieces,
  unit,
  label,
}: {
  pieces: number[]
  unit: 'cent' | 'euro' | 'mixed'
  label: string
}) {
  return (
    <span className="money-pieces" role="list" aria-label={label}>
      {pieces.map((piece, i) => {
        const value = unit === 'mixed' ? piece / 100 : piece
        const euros = unit === 'euro' || (unit === 'mixed' && piece >= 100)
        const note = euros && value >= 5
        return (
          <span key={i} role="listitem" className={note ? 'note' : euros ? 'coin euro' : 'coin'}>
            {euros ? `${value} €` : `${piece} c`}
          </span>
        )
      })}
    </span>
  )
}
