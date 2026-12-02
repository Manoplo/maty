import './money-pieces.css'

/** Monedas y billetes. En euros, los de 5 o más son billetes; en céntimos, todos son monedas. */
export function MoneyPieces({ pieces, unit, label }: { pieces: number[]; unit: 'cent' | 'euro'; label: string }) {
  return (
    <ul className="money-pieces" aria-label={label}>
      {pieces.map((piece, i) => {
        const note = unit === 'euro' && piece >= 5
        return (
          <li key={i} className={note ? 'note' : unit === 'euro' ? 'coin euro' : 'coin'}>
            {piece} {unit === 'cent' ? 'c' : '€'}
          </li>
        )
      })}
    </ul>
  )
}
