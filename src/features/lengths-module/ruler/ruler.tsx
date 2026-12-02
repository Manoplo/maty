import { at } from '../../../lib/at'
import './ruler.css'

const LEFT = 30
const WIDTH = 600

/** Una regla en centímetros, con un objeto apoyado en el cero y una llave que marca un tramo. */
export function Ruler({
  from = 0,
  to = 16,
  millimeters = false,
  object,
  bracket,
  label,
}: {
  from?: number
  to?: number
  /** Dibuja también los milímetros. */
  millimeters?: boolean
  /** Un objeto que empieza en el cero. Con `delay`, entra a partir de ese segundo. */
  object?: { length: number; delay?: number }
  /** Un tramo señalado por debajo de la regla. */
  bracket?: { from: number; to: number; text: string; delay?: number }
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
}) {
  const x = (cm: number) => LEFT + ((cm - from) / (to - from)) * WIDTH
  const cms = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const mms = millimeters ? Array.from({ length: (to - from) * 10 + 1 }, (_, i) => from + i / 10) : []
  const animated = (delay?: number) => (delay === undefined ? {} : { className: 'pop', style: at(delay) })

  return (
    <svg className="ruler" viewBox="0 0 660 200" role="img" aria-label={label}>
      {object && (
        <g>
          <g {...animated(object.delay)}>
            <rect className="object" x={x(0)} y="8" width={x(object.length) - x(0)} height="34" />
          </g>
          <path
            className={object.delay === undefined ? 'guide' : 'guide pop'}
            d={`M${x(object.length)} 42V70`}
            style={object.delay === undefined ? undefined : at(object.delay + 0.8)}
          />
        </g>
      )}
      <rect className="body" x="14" y="70" width="632" height="76" />
      {mms.map((cm) => (
        <path key={cm} className="tick" d={`M${x(cm)} 70V${Math.round(cm * 10) % 5 === 0 ? 98 : 88}`} />
      ))}
      {cms.map((cm) => (
        <g key={cm}>
          <path className="tick long" d={`M${x(cm)} 70V108`} />
          <text x={x(cm)} y="132">
            {cm}
          </text>
        </g>
      ))}
      {bracket && (
        <g {...animated(bracket.delay)}>
          <path className="brace" d={`M${x(bracket.from)} 160V172H${x(bracket.to)}V160`} />
          <text className="brace-text" x={(x(bracket.from) + x(bracket.to)) / 2} y="194">
            {bracket.text}
          </text>
        </g>
      )}
    </svg>
  )
}
