import type { Cell } from '../times-table'
import './fact-detail.css'

/** La multiplicación elegida, dibujada como cuadrícula, y la práctica de sus tablas. */
export function FactDetail({ cell: { a, b }, onPractice }: { cell: Cell; onPractice: (table: number) => void }) {
  return (
    <section className="fact-detail" aria-live="polite">
      <h2>
        {a} × {b} = {a * b}
      </h2>
      <div className="array" style={{ gridTemplateColumns: `repeat(${b}, var(--dot))` }} aria-hidden="true">
        {/* La clave hace que la cuadrícula vuelva a aparecer al cambiar de resultado. */}
        {Array.from({ length: a * b }, (_, i) => (
          <i key={`${a}-${b}-${i}`} />
        ))}
      </div>
      <p>
        {a} {a === 1 ? 'fila' : 'filas'} de {b}.
      </p>
      <div className="actions">
        {[...new Set([a, b])].map((table, i) => (
          <button key={table} type="button" className={i === 0 ? 'primary' : 'ghost'} onClick={() => onPractice(table)}>
            Practicar la tabla del {table}
          </button>
        ))}
      </div>
    </section>
  )
}
