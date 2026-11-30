import './block.css'

// Tamaño de cada pieza en unidades: [ancho, alto] de la cara frontal.
const SIZES = [
  [10, 10],
  [10, 10],
  [1, 10],
  [1, 1],
]

/** Pieza de base diez. `place`: 0 millar, 1 centena, 2 decena, 3 unidad. */
export function Block({ place }: { place: number }) {
  const [width, height] = SIZES[place]
  // El millar es un cubo: añade una tapa y un lateral de 3 unidades.
  const depth = place === 0 ? 3 : 0
  return (
    <svg className={`block place-${place}`} viewBox={`0 0 ${width + depth} ${height + depth}`} aria-hidden="true">
      {depth > 0 && (
        <>
          <polygon className="top" points="0,3 3,0 13,0 10,3" />
          <polygon className="side" points="10,3 13,0 13,10 10,13" />
        </>
      )}
      <rect className="edge" x="0" y={depth} width={width} height={height} />
      {Array.from({ length: width * height }, (_, i) => (
        <rect key={i} x={(i % width) + 0.08} y={Math.floor(i / width) + depth + 0.08} width="0.84" height="0.84" />
      ))}
    </svg>
  )
}
