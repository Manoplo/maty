import { labelsOf, titleOf, type Survey } from '../../data/generate-charts'
import { at } from '../../lib/at'
import './tally-table.css'

/** Las marcas de un recuento: grupos de cinco, con la quinta raya cruzada. */
function Marks({ count, delay }: { count: number; delay?: number }) {
  const groups = Array.from({ length: Math.ceil(count / 5) }, (_, g) => Math.min(5, count - g * 5))
  return (
    <span className="marks" role="img" aria-label={`${count} marcas`}>
      {groups.map((n, g) => (
        <svg
          key={g}
          viewBox="0 0 30 26"
          className={delay === undefined ? undefined : 'pop'}
          style={delay === undefined ? undefined : at(delay + g * 0.3)}
          aria-hidden="true"
        >
          {Array.from({ length: Math.min(n, 4) }, (_, i) => (
            <path key={i} d={`M${4 + i * 7} 2V24`} />
          ))}
          {n === 5 && <path d="M1 20L29 6" />}
        </svg>
      ))}
    </span>
  )
}

/** Una tabla de frecuencias: la opción, sus marcas de recuento y, si se pide, el número. */
export function TallyTable({
  survey,
  delay,
  showFrequency = false,
  secretRow,
}: {
  survey: Survey
  /** Si se indica, las marcas entran de fila en fila a partir de ese segundo. */
  delay?: number
  showFrequency?: boolean
  /** Una fila cuyo número no se dice a los lectores de pantalla: es la pregunta. */
  secretRow?: number
}) {
  return (
    <table className="tally-table">
      <caption>{titleOf(survey)}</caption>
      <thead>
        <tr>
          <th scope="col">Opción</th>
          <th scope="col">Recuento</th>
          {showFrequency && <th scope="col">Frecuencia</th>}
        </tr>
      </thead>
      <tbody>
        {labelsOf(survey).map((label, row) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>
              {row === secretRow ? (
                <span className="marks" role="img" aria-label="Las marcas de la pregunta">
                  <Marks count={survey.values[row]} delay={delay === undefined ? undefined : delay + row * 1.2} />
                </span>
              ) : (
                <Marks count={survey.values[row]} delay={delay === undefined ? undefined : delay + row * 1.2} />
              )}
            </td>
            {showFrequency && (
              <td className={delay === undefined ? 'frequency' : 'frequency pop'} style={delay === undefined ? undefined : at(delay + row * 1.2 + 0.8)}>
                {survey.values[row]}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
