import { useState } from 'react'
import { Lesson } from '../../componentes/lesson/lesson'
import { Maty } from '../../componentes/maty/maty'
import { COURSES, MODULES, type Course, type Module } from '../../data/curriculum'
import { Album } from '../../features/album/album'
import { ordinal } from '../../lib/ordinal'
import { completedIds, type CompleteProfile } from '../../lib/saved-data'
import './album-view.css'

export function AlbumView({
  profile,
  onLeave,
  onMaster,
}: {
  profile: CompleteProfile
  onLeave: () => void
  onMaster: (m: Module) => void
}) {
  const [course, setCourse] = useState<Course>(profile.course)
  const [open, setOpen] = useState<Module | null>(null)
  const [fresh, setFresh] = useState<string | null>(null)

  const done = completedIds(profile)
  const total = Object.values(MODULES)
    .flat()
    .filter((m) => done.includes(m.id)).length
  const modules = MODULES[course]
  const courseDone = modules.filter((m) => done.includes(m.id)).length

  const master = (m: Module) => {
    onMaster(m)
    setFresh(m.id)
    setOpen(null)
  }

  return (
    <>
      <header className="bar">
        <span className="logo">Maty</span>
        <nav className="tabs" aria-label="Curso">
          {COURSES.map((c) => (
            <button key={c} type="button" aria-current={c === course ? 'page' : undefined} onClick={() => setCourse(c)}>
              <span className="sr">Curso </span>
              {ordinal(c)}
            </button>
          ))}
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

      <main>
        <div className="hero">
          <Maty mood={courseDone === modules.length ? 'happy' : 'idle'} />
          <div>
            <h1>Álbum de {ordinal(course)}</h1>
            <p className="lead">
              {courseDone === modules.length
                ? '¡Álbum completo! Has pegado todos los cromos.'
                : `${courseDone} de ${modules.length} cromos pegados. Aprende, practica y pega el siguiente.`}
            </p>
          </div>
        </div>

        <Album
          key={course}
          modules={modules}
          done={done}
          fresh={fresh}
          onOpen={setOpen}
          onPeelEnd={() => setFresh(null)}
        />
        <p className="foot">
          {course === 3
            ? 'Las lecciones de este curso llegarán módulo a módulo.'
            : 'Módulos de ejemplo: el contenido definitivo llegará con las lecciones.'}
        </p>
      </main>

      {open && <Lesson module={open} onClose={() => setOpen(null)} onMaster={() => master(open)} done={done.includes(open.id)} />}
    </>
  )
}
