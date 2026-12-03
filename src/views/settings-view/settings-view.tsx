import { useState } from 'react'
import { ChoiceGroup } from '../../componentes/choice-group/choice-group'
import { MethodChoice } from '../../componentes/method-choice/method-choice'
import { ProfileForm } from '../../features/profile-form/profile-form'
import type { SubtractionMethod } from '../../lib/account-session'
import type { CompleteProfile, Profile, ProfileDetails } from '../../lib/saved-data'
import { ThemePicker } from './theme-picker/theme-picker'
import './settings-view.css'

const SOUND_OPTIONS = [
  { value: 'on', label: 'Con sonido' },
  { value: 'off', label: 'Sin sonido' },
]

/** Los ajustes de quien juega: sus datos y sus preferencias. */
export function SettingsView({
  profile,
  profiles,
  onSave,
  onSound,
  onMethod,
  onTheme,
}: {
  profile: CompleteProfile
  profiles: Profile[]
  onSave: (details: ProfileDetails) => void
  onSound: (sound: boolean) => void
  onMethod: (method: SubtractionMethod) => void
  onTheme: (themeId: string) => void
}) {
  const [saved, setSaved] = useState(false)

  return (
    <div className="settings">
      <h1>Mis ajustes</h1>

      <section className="panel">
        <h2>Colores</h2>
        <ThemePicker profile={profile} onTheme={onTheme} />
      </section>

      <section className="panel">
        <h2>Cómo juego</h2>
        <ChoiceGroup
          legend="Sonidos"
          name="sound"
          options={SOUND_OPTIONS}
          value={profile.sound ? 'on' : 'off'}
          onChange={(value) => onSound(value === 'on')}
        />
        <MethodChoice value={profile.subtraction} onChange={onMethod} />
      </section>

      <section className="panel">
        <h2>Mi perfil</h2>
        <div onChange={() => setSaved(false)}>
          <ProfileForm
            profile={profile}
            profiles={profiles}
            submitLabel="Guardar cambios"
            onSubmit={(details) => {
              onSave(details)
              setSaved(true)
            }}
          />
        </div>
        <p className="saved" role="status">
          {saved && 'Cambios guardados.'}
        </p>
      </section>
    </div>
  )
}
