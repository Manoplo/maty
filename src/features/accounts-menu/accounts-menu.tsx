import { Maty } from '../../componentes/maty/maty'
import { LEVEL_NAMES } from '../../data/generate-accounts'
import { OPERATION_NAMES } from '../../data/operation-names'
import { LEVELS, OPERATIONS, suggestedLevel, type Level, type Operation } from '../../lib/account-session'
import type { Course } from '../../data/curriculum'
import { SERIES } from '../../lib/module-session'
import type { Arithmetic } from '../../lib/saved-data'
import './accounts-menu.css'

/** Elegir qué practicar. Todos los niveles están abiertos. */
export function AccountsMenu({
  course,
  arithmetic,
  onStart,
  onResume,
}: {
  course: Course
  arithmetic: Arithmetic
  onStart: (op: Operation, level: Level) => void
  onResume: (op: Operation) => void
}) {
  const suggested = suggestedLevel(course)

  return (
    <>
      <div className="hero">
        <Maty />
        <div>
          <h1>Cuentas</h1>
          <p className="lead">Elige qué practicar. Cada serie tiene {SERIES} cuentas.</p>
        </div>
      </div>

      <div className="accounts-menu">
        {OPERATIONS.map((op) => {
          const progress = arithmetic[op]
          const session = progress?.session
          return (
            <section key={op} aria-labelledby={`menu-${op}`}>
              <h2 id={`menu-${op}`}>{OPERATION_NAMES[op].plural}</h2>
              <p className="total">Aciertos: {progress?.correct ?? 0}</p>
              {session && (
                <button type="button" className="primary" onClick={() => onResume(op)}>
                  Seguir: nivel {session.level}, cuenta {session.results.length + 1} de {SERIES}
                </button>
              )}
              <ul>
                {LEVELS.map((level) => (
                  <li key={level}>
                    <button
                      type="button"
                      className={level === suggested ? 'ghost suggested' : 'ghost'}
                      onClick={() => onStart(op, level)}
                    >
                      <b>Nivel {level}</b>
                      <span>{LEVEL_NAMES[level]}</span>
                      {level === suggested && <em>Tu curso</em>}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <p className="foot">La multiplicación y la división llegarán pronto.</p>
    </>
  )
}
