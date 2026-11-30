import { useEffect, useState } from 'react'
import { ChoiceGroup } from '../../componentes/choice-group/choice-group'
import { SessionBar } from '../../componentes/session-bar/session-bar'
import { MATY_LINES } from '../../data/maty-lines'
import { METHOD_OPTIONS, OPERATION_NAMES } from '../../data/operation-names'
import { ExerciseRun } from '../../features/exercise-run/exercise-run'
import { SeriesSummary } from '../../features/series-summary/series-summary'
import { accountsContent } from '../../features/vertical-account/accounts-content'
import type { AccountSession, Operation, SubtractionMethod } from '../../lib/account-session'
import { PASS, SERIES } from '../../lib/module-session'
import { playSound, type SoundName } from '../../lib/sound'

/** Una serie de cuentas a pantalla completa: sin explicación, nota mínima ni cromo. */
export function AccountsView({
  op,
  initial,
  method,
  sound,
  onResolve,
  onMethod,
  onSound,
  onExit,
}: {
  op: Operation
  initial: AccountSession
  method: SubtractionMethod
  sound: boolean
  /** Autoguardado de cada cuenta resuelta; `session` ya incluye su resultado. */
  onResolve: (session: AccountSession, correct: boolean) => void
  onMethod: (method: SubtractionMethod) => void
  onSound: (sound: boolean) => void
  onExit: () => void
}) {
  const [session, setSession] = useState(initial)
  const [resumed, setResumed] = useState(initial.results.length > 0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const play = (name: SoundName) => {
    if (sound) playSound(name)
  }
  const score = session.results.filter(Boolean).length

  return (
    <>
      <SessionBar
        backLabel="Cuentas"
        title={`${OPERATION_NAMES[op].plural} · Nivel ${session.level}`}
        sound={sound}
        onBack={onExit}
        onSound={onSound}
      />
      <main className="session">
        {finished ? (
          <SeriesSummary
            score={score}
            mood={score >= PASS ? 'happy' : 'idle'}
            message={`${MATY_LINES.seriesDone} ${score >= PASS ? MATY_LINES.greatSeries : MATY_LINES.keepGoing}`}
            primary={{
              label: `Otras ${SERIES} cuentas`,
              onClick: () => {
                setSession({ level: session.level, seed: Date.now(), results: [] })
                setResumed(false)
                setFinished(false)
              },
            }}
            secondary={{ label: 'Cambiar de nivel', onClick: onExit }}
          />
        ) : (
          <>
            {op === 'subtraction' && (
              <ChoiceGroup
                legend="¿Cómo restas?"
                name="method"
                options={METHOD_OPTIONS}
                value={method}
                onChange={onMethod}
              />
            )}
            <ExerciseRun
              key={session.seed}
              content={accountsContent(op, session.level, method)}
              session={session}
              resumed={resumed}
              play={play}
              onResolve={(correct) => {
                const next = { ...session, results: [...session.results, correct] }
                setSession(next)
                onResolve(next, correct)
              }}
              onFinish={() => {
                if (score >= PASS) play('pass')
                setFinished(true)
              }}
            />
          </>
        )}
      </main>
    </>
  )
}
