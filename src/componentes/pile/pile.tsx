import './pile.css'

/** Un montón de objetos sueltos, para contar y repartir. */
export function Pile({ count }: { count: number }) {
  return (
    <span className="pile" role="img" aria-label={count === 1 ? '1 cuadrado' : `${count} cuadrados`}>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  )
}
