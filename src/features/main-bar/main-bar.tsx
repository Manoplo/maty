import { COURSES, type Course } from '../../data/curriculum'
import { ordinal } from '../../lib/ordinal'
import type { CompleteProfile } from '../../lib/saved-data'
import './main-bar.css'

export type Tab = Course | 'accounts' | 'table'

export function MainBar({
  profile,
  total,
  tab,
  onTab,
  onLeave,
}: {
  profile: CompleteProfile
  total: number
  tab: Tab
  onTab: (tab: Tab) => void
  onLeave: () => void
}) {
  return (
    <header className="bar">
      <span className="logo">Maty</span>
      <nav className="tabs" aria-label="Secciones">
        {COURSES.map((c) => (
          <button key={c} type="button" aria-current={c === tab ? 'page' : undefined} onClick={() => onTab(c)}>
            <span className="sr">Curso </span>
            {ordinal(c)}
          </button>
        ))}
        <button type="button" aria-current={tab === 'accounts' ? 'page' : undefined} onClick={() => onTab('accounts')}>
          Cuentas
        </button>
        <button type="button" aria-current={tab === 'table' ? 'page' : undefined} onClick={() => onTab('table')}>
          Tabla
        </button>
      </nav>
      <button
        type="button"
        className="me"
        onClick={onLeave}
        aria-label={`${profile.name}, ${total} cromos. Cambiar de perfil`}
      >
        <span>
          <b>{profile.name}</b>
          <small>
            {total} {total === 1 ? 'cromo' : 'cromos'}
          </small>
        </span>
        <i className="avatar" style={{ background: profile.color }}>
          {profile.name[0]}
        </i>
      </button>
    </header>
  )
}
