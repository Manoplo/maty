import { useState } from 'react'
import { ChoiceGroup } from '../../componentes/choice-group/choice-group'
import { COURSES } from '../../data/curriculum'
import { SWATCH_NAMES, SWATCHES } from '../../data/swatches'
import { ordinal } from '../../lib/ordinal'
import { cleanName, isNameTaken } from '../../lib/profile-name'
import type { Gender, Profile, ProfileDetails } from '../../lib/saved-data'
import './profile-form.css'

const GENDERS: { value: Gender; label: string }[] = [
  { value: 'girl', label: 'Chica' },
  { value: 'boy', label: 'Chico' },
]

export function ProfileForm({
  profile,
  profiles,
  title,
  submitLabel,
  onSubmit,
  onBack,
}: {
  /** Perfil que se completa o se edita; sin él se crea uno nuevo. */
  profile?: Profile
  profiles: Profile[]
  /** Encabezado propio, si la pantalla no tiene ya uno. */
  title?: string
  submitLabel: string
  onSubmit: (details: ProfileDetails) => void
  onBack?: () => void
}) {
  const [name, setName] = useState(profile?.name ?? '')
  const [gender, setGender] = useState(profile?.gender ?? null)
  const [course, setCourse] = useState(profile?.course ?? null)
  const [color, setColor] = useState(profile?.color ?? SWATCHES[0])

  const clean = cleanName(name)
  const taken = clean !== '' && isNameTaken(clean, profiles, profile)
  const ready = clean !== '' && !taken && gender !== null && course !== null

  return (
    <form
      className="profile-form"
      onSubmit={(e) => {
        e.preventDefault()
        if (ready) onSubmit({ name: clean, gender, course, color })
      }}
    >
      {title && <h1>{title}</h1>}
      <label className="sr" htmlFor="profile-name">
        Tu nombre
      </label>
      <input
        id="profile-name"
        className="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={16}
        autoComplete="off"
        placeholder="Tu nombre o apodo"
        aria-invalid={taken}
        aria-describedby={taken ? 'profile-name-error' : undefined}
      />
      {taken && (
        <p id="profile-name-error" className="error" role="alert">
          Ese nombre ya está. Prueba con otro o añade una letra.
        </p>
      )}
      <ChoiceGroup legend="¿Eres chica o chico?" name="gender" options={GENDERS} value={gender} onChange={setGender} />
      <ChoiceGroup
        legend="¿En qué curso estás?"
        name="course"
        options={COURSES.map((c) => ({ value: c, label: ordinal(c) }))}
        value={course}
        onChange={setCourse}
      />
      <fieldset className="swatches">
        <legend>Elige tu color</legend>
        {SWATCHES.map((c, i) => (
          <label key={c} style={{ background: c }}>
            <input type="radio" name="color" checked={color === c} onChange={() => setColor(c)} aria-label={SWATCH_NAMES[i]} />
          </label>
        ))}
      </fieldset>
      <div className="actions">
        <button type="submit" className="primary" disabled={!ready}>
          {submitLabel}
        </button>
        {onBack && (
          <button type="button" className="ghost" onClick={onBack}>
            Volver
          </button>
        )}
      </div>
    </form>
  )
}
