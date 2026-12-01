import { Maty } from '../../componentes/maty/maty'
import { FACTORS, factState, FACT_KEYS, isTableMastered, masteredCount, type Facts } from '../../data/times-table'
import { FactDetail } from './fact-detail/fact-detail'
import './times-table.css'

const STATE_NAMES = { new: 'sin practicar', started: 'a medias', mastered: 'dominado' }

export interface Cell {
  a: number
  b: number
}

/** La tabla pitagórica: cada resultado se colorea al dominarlo. */
export function TimesTable({
  facts,
  selected,
  onSelect,
  onPractice,
}: {
  facts: Facts
  selected: Cell
  onSelect: (cell: Cell) => void
  onPractice: (table: number) => void
}) {
  const complete = FACTORS.filter((n) => isTableMastered(facts, n))

  return (
    <>
      <div className="hero">
        <Maty mood={complete.length === FACTORS.length ? 'happy' : 'idle'} />
        <div>
          <h1>Tabla pitagórica</h1>
          <p className="lead">
            Dominas {masteredCount(facts)} de {FACT_KEYS.length} resultados.
            {complete.length > 0 && ` Tablas completas: ${complete.join(', ')}.`}
          </p>
        </div>
      </div>

      <div className="times-table">
        <div className="board">
          <table>
            <caption className="sr">Tabla de multiplicar del 1 al 10. Toca un resultado para verlo.</caption>
            <thead>
              <tr>
                <th scope="col">×</th>
                {FACTORS.map((b) => (
                  <th key={b} scope="col" className={b === selected.b ? 'on' : ''}>
                    {b}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FACTORS.map((a) => (
                <tr key={a}>
                  <th scope="row" className={a === selected.a ? 'on' : ''}>
                    {a}
                  </th>
                  {FACTORS.map((b) => {
                    const state = factState(facts, a, b)
                    const current = a === selected.a && b === selected.b
                    const line = a === selected.a ? b <= selected.b : b === selected.b && a <= selected.a
                    return (
                      <td key={b}>
                        <button
                          type="button"
                          className={`${state} ${current ? 'current' : line ? 'line' : ''}`}
                          aria-pressed={current}
                          aria-label={`${a} por ${b}, ${a * b}, ${STATE_NAMES[state]}`}
                          onClick={() => onSelect({ a, b })}
                        >
                          {a * b}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="legend">
            <li>
              <i className="started" /> A medias: un acierto
            </li>
            <li>
              <i className="mastered" /> Dominado: dos aciertos
            </li>
          </ul>
        </div>
        <FactDetail cell={selected} onPractice={onPractice} />
      </div>
    </>
  )
}
