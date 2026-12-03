import { labelsOf, titleOf, type Survey } from '../../../data/generate-charts'
import { at } from '../../../lib/at'
import './data-table.css'

/** Una encuesta en forma de tabla. */
export function DataTable({ survey, delay }: { survey: Survey; delay?: number }) {
  return (
    <table className="data-table">
      <caption>{titleOf(survey)}</caption>
      <thead>
        <tr>
          <th scope="col">Opción</th>
          <th scope="col">Votos</th>
        </tr>
      </thead>
      <tbody>
        {labelsOf(survey).map((label, i) => (
          <tr
            key={label}
            className={delay === undefined ? undefined : 'pop'}
            style={delay === undefined ? undefined : at(delay + i * 0.6)}
          >
            <th scope="row">{label}</th>
            <td>{survey.values[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
