import './part-square.css'

/** Un cuadrado pintado de izquierda a derecha y, si se pide, con una raya. */
export function PartSquare({ painted = 0, cut, label }: { painted?: number; cut?: number; label: string }) {
  return (
    <svg className="part-square" viewBox="0 0 100 100" role="img" aria-label={label}>
      <rect className="paint" x="0" y="0" width={painted} height="100" />
      <rect className="frame" x="2" y="2" width="96" height="96" />
      {cut !== undefined && <path className="cut" d={`M${cut} 2V98`} />}
    </svg>
  )
}
