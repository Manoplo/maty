import { useEffect, useState } from 'react'
import { SessionBar } from '../../componentes/session-bar/session-bar'
import { MATY_LINES } from '../../data/maty-lines'
import { factSeries, isTableMastered, type Facts } from '../../data/times-table'
import { ExerciseRun } from '../../features/exercise-run/exercise-run'
import { factContent } from '../../features/fact-exercise/fact-content'
import { SeriesSummary } from '../../features/series-summary/series-summary'
import { PASS } from '../../lib/module-session'
import { playSound, type SoundName } from '../../lib/sound'

/** Los diez resultados de una tabla a pantalla completa. */
export function TablePractice({
  table,
  facts,
  sound,
  onResolve,
  onSound,
  onExit,
}: {
  table: number
  facts: Facts
  sound: boolean
  /** Autoguardado de cada resultado. */
  onResolve: (a: number, b: number, correct: boolean) => void
  onSound: (sound: boolean) => void
  onExit: () => void
}) {
  const [series, setSeries] = useState(() => ({ seed: Date.now(), results: [] as boolean[] }))
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const play = (name: SoundName) => {
    if (sound) playSound(name)
  }
  const score = series.results.filter(Boolean).length
  const mastered = isTableMastered(facts, table)

  return (
    <>
      <SessionBar backLabel="Tabla" title={`Tabla del ${table}`} sound={sound} onBack={onExit} onSound={onSound} />
      <main className="session">
        {finished ? (
          <SeriesSummary
            score={score}
            mood={mastered || score >= PASS ? 'happy' : 'idle'}
            message={
              mastered
                ? `¡Ya dominas la tabla del ${table}!`
                : `${MATY_LINES.seriesDone} ${score >= PASS ? MATY_LINES.greatSeries : MATY_LINES.keepGoing}`
            }
            primary={{
              label: 'Otra vez',
              onClick: () => {
                setSeries({ seed: Date.now(), results: [] })
                setFinished(false)
              },
            }}
            secondary={{ label: 'Volver a la tabla', onClick: onExit }}
          />
        ) : (
          <ExerciseRun
            key={series.seed}
            content={factContent(table)}
            session={series}
            resumed={false}
            play={play}
            onResolve={(correct) => {
              const { n } = factSeries(table, series.seed)[series.results.length]
              setSeries({ ...series, results: [...series.results, correct] })
              onResolve(table, n, correct)
            }}
            onFinish={() => {
              if (score >= PASS) play('pass')
              setFinished(true)
            }}
          />
        )}
      </main>
    </>
  )
}
