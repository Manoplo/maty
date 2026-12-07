import { useState } from 'react'
import { Avatar } from '../../componentes/avatar/avatar'
import { Plus } from '../../componentes/icons/plus'
import { Maty } from '../../componentes/maty/maty'
import { isComplete, type Profile, type ProfileDetails } from '../../lib/saved-data'
import { ProfileForm } from '../../features/profile-form/profile-form'
import { InstallPrompt } from '../../features/install-prompt/install-prompt'
import './who.css'

export function Who({
  profiles,
  onChoose,
  onSave,
  onAdults,
}: {
  profiles: Profile[]
  onChoose: (id: string) => void
  /** Sin `id` crea un perfil nuevo. */
  onSave: (details: ProfileDetails, id?: string) => void
  onAdults: () => void
}) {
  const [editing, setEditing] = useState<Profile | 'new' | null>(profiles.length === 0 ? 'new' : null)
  const current = editing === 'new' ? undefined : (editing ?? undefined)

  return (
    <main className={editing ? 'who editing' : 'who'}>
      <span className="logo big">Maty</span>
      <Maty />
      {editing === null ? (
        <>
          <h1>¿Quién va a jugar?</h1>
          <ul className="people">
            {profiles.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => (isComplete(p) ? onChoose(p.id) : setEditing(p))}>
                  <Avatar name={p.name} color={p.color} look={p.look} large />
                  {p.name}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setEditing('new')}>
                <i className="avatar lg add">
                  <Plus />
                </i>
                Nuevo perfil
              </button>
            </li>
          </ul>
        </>
      ) : (
        <ProfileForm
          key={current?.id ?? 'new'}
          profile={current}
          profiles={profiles}
          title={current ? `¡Hola, ${current.name}! Termina tu perfil` : '¡Hola! ¿Cómo te llamas?'}
          submitLabel="Empezar"
          onSubmit={(details) => onSave(details, current?.id)}
          onBack={profiles.length > 0 ? () => setEditing(null) : undefined}
        />
      )}
      {editing === null && <InstallPrompt />}
      <button type="button" className="ghost adults" onClick={onAdults}>
        Zona de mayores
      </button>
    </main>
  )
}
