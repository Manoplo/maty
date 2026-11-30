import { useState } from 'react'
import { Lesson } from '../../componentes/lesson/lesson'
import { Maty } from '../../componentes/maty/maty'
import { MODULES, type Course, type Module } from '../../data/curriculum'
import { ordinal } from '../../lib/ordinal'
import { completedIds, type CompleteProfile } from '../../lib/saved-data'
import { Album } from '../album/album'
import { MODULE_CONTENT } from '../module-registry/module-registry'
import './course-album.css'

export function CourseAlbum({
  course,
  profile,
  fresh,
  onOpen,
  onMaster,
  onPeelEnd,
}: {
  course: Course
  profile: CompleteProfile
  /** Cromo recién ganado, que se pega con animación. */
  fresh: string | null
  /** Abre un módulo con contenido. */
  onOpen: (m: Module) => void
  /** Pega el cromo de prueba de un módulo sin contenido. */
  onMaster: (m: Module) => void
  onPeelEnd: () => void
}) {
  const [preview, setPreview] = useState<Module | null>(null)
  const done = completedIds(profile)
  const modules = MODULES[course]
  const courseDone = modules.filter((m) => done.includes(m.id)).length
  const started = modules.filter((m) => profile.modules[m.id]?.session).map((m) => m.id)

  return (
    <>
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
        modules={modules}
        done={done}
        started={started}
        fresh={fresh}
        onOpen={(m) => (MODULE_CONTENT[m.id] ? onOpen(m) : setPreview(m))}
        onPeelEnd={onPeelEnd}
      />
      <p className="foot">
        {course === 3
          ? 'Las demás lecciones de este curso llegarán módulo a módulo.'
          : 'Módulos de ejemplo: el contenido definitivo llegará con las lecciones.'}
      </p>

      {preview && (
        <Lesson
          module={preview}
          done={done.includes(preview.id)}
          onClose={() => setPreview(null)}
          onMaster={() => {
            onMaster(preview)
            setPreview(null)
          }}
        />
      )}
    </>
  )
}
