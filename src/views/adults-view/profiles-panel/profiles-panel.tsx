import { useState } from 'react'
import { Avatar } from '../../../componentes/avatar/avatar'
import { ConfirmDialog } from '../../../componentes/confirm-dialog/confirm-dialog'
import { ordinal } from '../../../lib/ordinal'
import type { Profile } from '../../../lib/saved-data'
import './profiles-panel.css'

type Action = 'reset' | 'delete'

export function ProfilesPanel({
  profiles,
  onReset,
  onDelete,
}: {
  profiles: Profile[]
  onReset: (profileId: string) => void
  onDelete: (profileId: string) => void
}) {
  const [asking, setAsking] = useState<{ action: Action; profile: Profile } | null>(null)

  return (
    <section className="panel profiles-panel">
      <h2>Perfiles</h2>
      <p>
        {profiles.length === 0
          ? 'Todavía no hay ningún perfil.'
          : 'El nombre, el curso y el color se cambian en los ajustes (el engranaje) de cada perfil.'}
      </p>
      <ul>
        {profiles.map((p) => (
          <li key={p.id}>
            <Avatar name={p.name} color={p.color} look={p.look} />
            <span>
              <b>{p.name}</b>
              <small>{p.course ? `${ordinal(p.course)} de Primaria` : 'Perfil sin terminar'}</small>
            </span>
            <button type="button" className="ghost" onClick={() => setAsking({ action: 'reset', profile: p })}>
              Reiniciar progreso<span className="sr"> de {p.name}</span>
            </button>
            <button type="button" className="ghost" onClick={() => setAsking({ action: 'delete', profile: p })}>
              Borrar<span className="sr"> a {p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {asking && (
        <ConfirmDialog
          title={asking.action === 'reset' ? `¿Reiniciar a ${asking.profile.name}?` : `¿Borrar a ${asking.profile.name}?`}
          confirmLabel={asking.action === 'reset' ? 'Reiniciar' : 'Borrar'}
          onCancel={() => setAsking(null)}
          onConfirm={() => {
            const run = asking.action === 'reset' ? onReset : onDelete
            run(asking.profile.id)
            setAsking(null)
          }}
        >
          <p>
            {asking.action === 'reset'
              ? 'Se perderán sus cromos, cuentas, tabla, logros y recompensas. El perfil se queda.'
              : 'Se borrará el perfil con todo su progreso.'}{' '}
            No se puede deshacer.
          </p>
        </ConfirmDialog>
      )}
    </section>
  )
}
