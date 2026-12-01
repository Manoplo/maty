import './given-answer.css'

/** Al mostrar la solución en las casillas, deja claro que ya no es lo que se escribió. */
export function GivenAnswer({ answer }: { answer: string }) {
  return (
    <p className="given-answer">
      <b>Esta es la solución.</b> Tú habías puesto {answer}.
    </p>
  )
}
