import { useState } from 'react'
import { Plus } from '../../componentes/icons/plus'
import { Maty } from '../../componentes/maty/maty'
import { SWATCHES } from '../../data/swatches'
import type { Profile } from '../../lib/storage'
import './who.css'

export function Who({
  profiles,
  onChoose,
  onAdd,
}: {
  profiles: Profile[]
  onChoose: (id: string) => void
  onAdd: (n: string, c: string) => void
}) {
  const [adding, setAdding] = useState(profiles.length === 0)
  const [name, setName] = useState('')
  const [color, setColor] = useState(SWATCHES[0])
  return (
    <main className="who">
      <span className="logo big">Maty</span>
      <Maty />
      {!adding ? (
        <>
          <h1>¿Quién va a jugar?</h1>
          <ul className="people">
            {profiles.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => onChoose(p.id)}>
                  <i className="avatar lg" style={{ background: p.color }}>
                    {p.name[0]}
                  </i>
                  {p.name}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setAdding(true)}>
                <i className="avatar lg add">
                  <Plus />
                </i>
                Nueva niña
              </button>
            </li>
          </ul>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (name.trim()) onAdd(name.trim(), color)
          }}
        >
          <h1>¡Hola! ¿Cómo te llamas?</h1>
          <label className="sr" htmlFor="n">
            Tu nombre
          </label>
          <input
            id="n"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={16}
            autoComplete="off"
            placeholder="Tu nombre"
          />
          <fieldset>
            <legend>Elige tu color</legend>
            {SWATCHES.map((c) => (
              <label key={c} className="sw" style={{ background: c }}>
                <input type="radio" name="color" checked={color === c} onChange={() => setColor(c)} aria-label={c} />
              </label>
            ))}
          </fieldset>
          <div className="actions">
            <button type="submit" className="primary" disabled={!name.trim()}>
              Empezar
            </button>
            {profiles.length > 0 && (
              <button type="button" className="ghost" onClick={() => setAdding(false)}>
                Volver
              </button>
            )}
          </div>
        </form>
      )}
    </main>
  )
}
