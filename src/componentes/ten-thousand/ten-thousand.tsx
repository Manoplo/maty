import './ten-thousand.css'

/** Una decena de millar: diez millares, en una columna de diez cubos. */
export function TenThousand() {
  return (
    <svg className="ten-thousand" viewBox="0 0 10 100" aria-hidden="true">
      <rect className="edge" x="0" y="0" width="10" height="100" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x="0.6" y={i * 10 + 0.6} width="8.8" height="8.8" />
      ))}
    </svg>
  )
}
