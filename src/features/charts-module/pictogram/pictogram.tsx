import { labelsOf, titleOf, type Survey } from '../../../data/generate-charts'
import { at } from '../../../lib/at'
import './pictogram.css'

/** Una encuesta contada con dibujos: cada uno vale `value` votos. */
export function Pictogram({ survey, value, delay }: { survey: Survey; value: number; delay?: number }) {
  return (
    <figure className="pictogram">
      <figcaption>{titleOf(survey)}</figcaption>
      <ul>
        {labelsOf(survey).map((label, row) => (
          <li key={label}>
            <b>{label}</b>
            <span role="img" aria-label={`${survey.values[row] / value} dibujos`}>
              {Array.from({ length: survey.values[row] / value }, (_, i) => (
                <i
                  key={i}
                  className={delay === undefined ? undefined : 'pop'}
                  style={delay === undefined ? undefined : at(delay + row * 0.6 + i * 0.1)}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p>
        <i /> = {value} votos
      </p>
    </figure>
  )
}
