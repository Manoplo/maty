import { useEffect, useState } from 'react'
import { MethodChoice } from '../../componentes/method-choice/method-choice'
import { SessionBar } from '../../componentes/session-bar/session-bar'
import type { Module } from '../../data/curriculum'
import { MATY_LINES } from '../../data/maty-lines'
import { ExerciseRun } from '../../features/exercise-run/exercise-run'
import { LessonSteps } from '../../features/lesson-steps/lesson-steps'
import type { ModuleContent } from '../../features/module-player/module-content'
import { ModuleReward } from '../../features/module-reward/module-reward'
import { SeriesSummary } from '../../features/series-summary/series-summary'
import {
  isPassed,
  isSeriesOver,
  newSeries,
  PASS,
  record,
  resume,
  score,
  startSession,
  toStage,
  type Session,
} from '../../lib/module-session'
import type { SubtractionMethod } from '../../lib/account-session'
import type { ModuleProgress } from '../../lib/saved-data'
import { playSound, type SoundName } from '../../lib/sound'
import { StageTrail, type TrailStage } from './stage-trail/stage-trail'

const TRAIL_STAGE = { watch: 'Mira', try: 'Prueba', practice: 'Practica' } as const

export function ModuleView({
  module: m,
  index,
  content,
  progress,
  sound,
  method,
  onMethod,
  onSave,
  onSound,
  onExit,
}: {
  module: Module
  index: number
  content: ModuleContent
  progress: ModuleProgress | undefined
  sound: boolean
  method: SubtractionMethod
  onMethod: (method: SubtractionMethod) => void
  /** Autoguardado; `null` cierra la sesión del módulo. `fact` es un resultado de la tabla recién acertado. */
  onSave: (session: Session | null, fact?: [number, number] | null) => void
  onSound: (sound: boolean) => void
  /** `collected` indica que hay un cromo que pegar. */
  onExit: (collected?: boolean) => void
}) {
  const [session, setSession] = useState(() =>
    progress?.session ? resume(progress.session) : startSession(Date.now()),
  )
  const [resumed, setResumed] = useState(
    () => !!progress?.session && (session.stage !== 'watch' || session.step > 0),
  )
  const [showResult, setShowResult] = useState(() => isSeriesOver(session))
  /** Paso de la explicación cuando se vuelve a ver sin salir del ejercicio. */
  const [rewatch, setRewatch] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const play = (name: SoundName) => {
    if (sound) playSound(name)
  }
  const update = (next: Session, fact?: [number, number] | null) => {
    setSession(next)
    onSave(next, fact)
  }
  const go = (next: Session) => {
    setResumed(false)
    setShowResult(false)
    setRewatch(null)
    update(next)
  }

  const watching = session.stage === 'watch'
  const reviewing = rewatch !== null
  const current: TrailStage = reviewing
    ? 'Mira'
    : showResult && isPassed(session)
      ? 'Cromo'
      : TRAIL_STAGE[session.stage]

  const links: Partial<Record<TrailStage, () => void>> = {}
  if (reviewing) links[TRAIL_STAGE[session.stage]] = () => setRewatch(null)
  else if (!watching) links.Mira = () => setRewatch(0)
  // Con el cromo ganado se puede ir directamente a practicar.
  if (progress?.completed && watching) links.Practica = () => go(newSeries(session, Date.now()))

  return (
    <>
      <SessionBar backLabel="Álbum" title={m.title} sound={sound} onBack={() => onExit()} onSound={onSound} />
      <main className="session">
        <StageTrail current={current} links={links} />
        {reviewing && (
          <LessonSteps
            steps={content.steps}
            step={rewatch}
            finishLabel="Volver"
            onStep={setRewatch}
            onFinish={() => setRewatch(null)}
          />
        )}
        {/* Se oculta, sin desmontarlo, para no perder el ejercicio al repasar. */}
        <div className="session-stage" hidden={reviewing}>
          {watching ? (
            <LessonSteps
              steps={content.steps}
              step={session.step}
              finishLabel="Ahora yo"
              onStep={(step) => update({ ...session, step })}
              onFinish={() => go(toStage(session, 'try'))}
            />
          ) : !showResult ? (
            <>
              {content.usesSubtractionMethod && <MethodChoice value={method} onChange={onMethod} />}
              <ExerciseRun
                key={`${session.stage}-${session.seed}`}
                content={content}
                session={session}
                resumed={resumed}
                play={play}
                onResolve={(correct, exercise) => {
                  // En la prueba guiada se puede intentar sin límite: no cuenta para la tabla.
                  const counts = correct && session.stage === 'practice'
                  update(record(session, correct), counts ? content.fact?.(exercise) : null)
                }}
                onFinish={() => {
                  if (session.stage === 'try') return go(toStage(session, 'practice'))
                  if (isPassed(session)) play('pass')
                  setShowResult(true)
                }}
              />
            </>
          ) : isPassed(session) ? (
            <ModuleReward
              index={index}
              title={m.title}
              score={score(session)}
              onCollect={() => {
                play('sticker')
                onSave(null)
                onExit(true)
              }}
            />
          ) : (
            <SeriesSummary
              score={score(session)}
              message={`${MATY_LINES.keepGoing} Con ${PASS} aciertos consigues el cromo.`}
              primary={{ label: 'Otros ejercicios', onClick: () => go(newSeries(session, Date.now())) }}
              secondary={{ label: 'Ver la explicación', onClick: () => setRewatch(0) }}
            />
          )}
        </div>
      </main>
    </>
  )
}
