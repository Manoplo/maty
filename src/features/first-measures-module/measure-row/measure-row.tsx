import { at } from '../../../lib/at'
import './measure-row.css'

const CELLS = 10

/** Una cinta sobre una fila de cubos que empieza en el cero. */
export function MeasureRow({ n, delay }: { n: number; delay?: number }) {
  return (
    <div className="measure-row" role="img" aria-label="Una cinta sobre una fila de cubos, que empieza en el cero">
      <span className={delay === undefined ? 'ribbon' : 'ribbon slide'} style={{ ...at(delay ?? 0), ['--cells' as string]: n, ['--from' as string]: '-4rem' }} />
      <span className="cells">
        {Array.from({ length: CELLS }, (_, i) => (
          <i key={i} />
        ))}
      </span>
      <b>0</b>
    </div>
  )
}
