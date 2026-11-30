import './stage-trail.css'

const TRAIL = ['Mira', 'Prueba', 'Practica', 'Cromo'] as const

export type TrailStage = (typeof TRAIL)[number]

/** Dónde se está dentro del módulo; algunas fases se pueden abrir desde aquí. */
export function StageTrail({
  current,
  links,
}: {
  current: TrailStage
  links: Partial<Record<TrailStage, () => void>>
}) {
  return (
    <ol className="stage-trail">
      {TRAIL.map((stage) => (
        <li key={stage} aria-current={stage === current ? 'step' : undefined}>
          {links[stage] && stage !== current ? (
            <button type="button" onClick={links[stage]}>
              {stage}
            </button>
          ) : (
            <span>{stage}</span>
          )}
        </li>
      ))}
    </ol>
  )
}
