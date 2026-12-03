// Los logros: qué hay que conseguir para cada uno y qué recompensa entrega.
import { OPERATIONS, type Operation } from '../lib/account-session.ts'
import type { Gender, Profile } from '../lib/saved-data.ts'
import { COURSES, LESSON_IDS, MODULES } from './curriculum.ts'
import { FACTORS, isTableMastered } from './times-table.ts'

export const GROUPS = ['modules', 'tables', ...OPERATIONS] as const
export type Group = (typeof GROUPS)[number]

export const GROUP_NAMES: Record<Group, string> = {
  modules: 'Módulos',
  tables: 'Tabla pitagórica',
  sum: 'Sumas',
  subtraction: 'Restas',
  multiplication: 'Multiplicaciones',
  division: 'Divisiones',
}

export interface Achievement {
  id: string
  group: Group
  /** `course` pide todos los módulos de un mismo curso. */
  goal: number | 'course'
  /** Id de su recompensa en `rewards.ts`. */
  reward: string
  title: Record<Gender, string>
  description: string
  /** No se cuenta qué pide hasta conseguirlo. */
  secret?: boolean
}

const same = (title: string) => ({ girl: title, boy: title })

const MODULE_ACHIEVEMENTS: Achievement[] = [
  { id: 'modules-1', group: 'modules', goal: 1, reward: 'photo-maty', title: same('Primer cromo'), description: 'Completa un módulo.' },
  { id: 'modules-5', group: 'modules', goal: 5, reward: 'color-yellow', title: same('Cinco cromos'), description: 'Completa 5 módulos.' },
  { id: 'modules-course', group: 'modules', goal: 'course', reward: 'face-sunglasses', title: same('Álbum completo'), description: 'Completa todos los módulos de un curso.' },
]

const TABLE_ACHIEVEMENTS: Achievement[] = [
  { id: 'tables-1', group: 'tables', goal: 1, reward: 'face-round', title: same('Primera tabla'), description: 'Domina una tabla de multiplicar.' },
  { id: 'tables-5', group: 'tables', goal: 5, reward: 'color-chocolate', title: same('Cinco tablas'), description: 'Domina 5 tablas de multiplicar.' },
  { id: 'tables-all', group: 'tables', goal: FACTORS.length, reward: 'head-crown', title: { girl: 'Reina de las tablas', boy: 'Rey de las tablas' }, description: 'Completa la tabla pitagórica entera.' },
]

export const ACCOUNT_GOALS = [1, 5, 10, 20, 50, 100, 500] as const

const NOUNS: Record<Operation, { one: string; many: string }> = {
  sum: { one: 'suma', many: 'sumas' },
  subtraction: { one: 'resta', many: 'restas' },
  multiplication: { one: 'multiplicación', many: 'multiplicaciones' },
  division: { one: 'división', many: 'divisiones' },
}

/** En el orden de `ACCOUNT_GOALS`. */
const ACCOUNT_REWARDS: Record<Operation, string[]> = {
  sum: ['background-meadow', 'neck-bowtie', 'color-green', 'head-cap', 'background-sunset', 'head-wizard', 'color-gold'],
  subtraction: ['background-beach', 'neck-scarf', 'color-blue', 'head-flower', 'background-night', 'face-heart', 'color-galaxy'],
  multiplication: ['background-forest', 'neck-medal', 'color-violet', 'head-party', 'background-volcano', 'head-pirate', 'color-fire'],
  division: ['background-snow', 'neck-pearls', 'color-orange', 'head-bow', 'background-rainbow', 'face-diving', 'color-ghost'],
}

function accountTitle(op: Operation, goal: (typeof ACCOUNT_GOALS)[number]): Record<Gender, string> {
  const { one, many } = NOUNS[op]
  const of = `de las ${many}`
  switch (goal) {
    case 1:
      return same(`Primera ${one}`)
    case 5:
      return { girl: `Aprendiza ${of}`, boy: `Aprendiz ${of}` }
    case 10:
      return { girl: `Exploradora ${of}`, boy: `Explorador ${of}` }
    case 20:
      return { girl: `Experta en ${many}`, boy: `Experto en ${many}` }
    case 50:
      return { girl: `Campeona ${of}`, boy: `Campeón ${of}` }
    case 100:
      return { girl: `Reina ${of}`, boy: `Rey ${of}` }
    case 500:
      return same(`Leyenda ${of}`)
  }
}

const ACCOUNT_ACHIEVEMENTS: Achievement[] = OPERATIONS.flatMap((op) =>
  ACCOUNT_GOALS.map((goal, i) => ({
    id: `${op}-${goal}`,
    group: op,
    goal,
    reward: ACCOUNT_REWARDS[op][i],
    title: accountTitle(op, goal),
    description: `Acierta ${goal} ${goal === 1 ? NOUNS[op].one : NOUNS[op].many} en Cuentas.`,
    ...(goal === 500 && { secret: true }),
  })),
)

export const ACHIEVEMENTS: Achievement[] = [...MODULE_ACHIEVEMENTS, ...TABLE_ACHIEVEMENTS, ...ACCOUNT_ACHIEVEMENTS]

export type Practice = Pick<Profile, 'modules' | 'arithmetic' | 'facts'>

/** Solo cuentan los módulos con lección: los de ejemplo no dan logros. */
const isDone = (practice: Practice, id: string) => LESSON_IDS.has(id) && !!practice.modules[id]?.completed

/** El curso con lecciones más cerca de completarse. */
function bestCourse(practice: Practice) {
  const courses = COURSES.map((c) => MODULES[c])
    .filter((modules) => modules.every((m) => LESSON_IDS.has(m.id)))
    .map((modules) => ({ current: modules.filter((m) => isDone(practice, m.id)).length, goal: modules.length }))
  return courses.reduce((best, c) => (c.current / c.goal > best.current / best.goal ? c : best))
}

/** Cuánto se lleva de un logro; `current` nunca pasa de `goal`. */
export function achievementProgress(practice: Practice, { group, goal }: Achievement) {
  if (goal === 'course') return bestCourse(practice)
  const current =
    group === 'modules'
      ? [...LESSON_IDS].filter((id) => isDone(practice, id)).length
      : group === 'tables'
        ? FACTORS.filter((table) => isTableMastered(practice.facts, table)).length
        : (practice.arithmetic[group]?.correct ?? 0)
  return { current: Math.min(current, goal), goal }
}

export function isEarned(practice: Practice, achievement: Achievement) {
  const { current, goal } = achievementProgress(practice, achievement)
  return current >= goal
}
