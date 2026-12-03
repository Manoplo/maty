import type { RoundBody } from '../../../../data/solids'

const ROUND_PATHS: Record<RoundBody, { fill: string; base?: string; lines: string; hidden: string }> = {
  cylinder: {
    fill: 'M45 50A55 18 0 0 1 155 50V150A55 18 0 0 1 45 150Z',
    base: 'M45 50A55 18 0 1 0 155 50A55 18 0 1 0 45 50Z',
    lines: 'M45 50A55 18 0 1 0 155 50A55 18 0 1 0 45 50ZM45 50V150A55 18 0 0 0 155 150V50',
    hidden: 'M45 150A55 18 0 0 1 155 150',
  },
  cone: {
    fill: 'M100 25L160 150A60 19 0 0 1 40 150Z',
    lines: 'M40 150L100 25L160 150A60 19 0 0 1 40 150',
    hidden: 'M40 150A60 19 0 0 1 160 150',
  },
  sphere: {
    fill: 'M30 100A70 70 0 1 0 170 100A70 70 0 1 0 30 100Z',
    lines: 'M30 100A70 70 0 1 0 170 100A70 70 0 1 0 30 100ZM30 100A70 22 0 0 0 170 100',
    hidden: 'M30 100A70 22 0 0 1 170 100',
  },
}

export function RoundShape({ solid }: { solid: RoundBody }) {
  const { fill, base, lines, hidden } = ROUND_PATHS[solid]
  return (
    <>
      <path className="face" d={fill} />
      {base && <path className="face top" d={base} />}
      <path className="edge hidden" d={hidden} />
      <path className="edge" d={lines} />
    </>
  )
}
