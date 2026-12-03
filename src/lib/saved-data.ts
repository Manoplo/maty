import { ACHIEVEMENTS, isEarned } from '../data/achievements.ts'
import { COURSES, type Course } from '../data/curriculum.ts'
import { DEFAULT_LOOK, findReward, isEquipped, SLOTS, toggleLook, type Look } from '../data/rewards.ts'
import { SWATCHES } from '../data/swatches.ts'
import { DEFAULT_THEME, findTheme, isThemeUnlocked, themeOf } from '../data/themes.ts'
import { FACT_KEYS, factKey, MASTERY, type Facts } from '../data/times-table.ts'
import {
  isAccountSession,
  OPERATIONS,
  SUBTRACTION_METHODS,
  type AccountSession,
  type Operation,
  type SubtractionMethod,
} from './account-session.ts'
import { isPassed, isSession, score, SERIES, type Session } from './module-session.ts'

/** Súbela al cambiar la forma de los datos y añade la migración en `readSaved`. */
export const VERSION = 8

export type Gender = 'girl' | 'boy'

export interface ModuleProgress {
  completed: boolean
  completedAt: string | null
  /** Aciertos de la mejor serie superada. */
  bestScore?: number
  /** Dónde se dejó el módulo. */
  session?: Session
}

/** Lo practicado en una operación de «Cuentas». */
export interface OperationProgress {
  attempted: number
  correct: number
  /** Serie a medias. */
  session?: AccountSession
}

export type Arithmetic = Partial<Record<Operation, OperationProgress>>

export interface Unlocked {
  unlockedAt: string
  /** Ya se ha celebrado y la niña o el niño lo ha cerrado. */
  seen: boolean
}

export interface ProfileDetails {
  name: string
  gender: Gender
  color: string
  course: Course
}

export interface Profile {
  id: string
  name: string
  /** `null` en perfiles migrados que aún no lo han elegido. */
  gender: Gender | null
  color: string
  course: Course | null
  modules: Record<string, ModuleProgress>
  sound: boolean
  /** Cómo resta con llevadas. */
  subtraction: SubtractionMethod
  arithmetic: Arithmetic
  /** Aciertos en la tabla pitagórica. */
  facts: Facts
  /** Logros conseguidos, por id. */
  achievements: Record<string, Unlocked>
  /** Recompensas puestas. */
  look: Look
  /** Id del tema de colores. */
  theme: string
}

export type CompleteProfile = Profile & ProfileDetails

/** Ajustes del dispositivo, comunes a todos los perfiles. */
export interface Settings {
  /** Sin animaciones, aunque el sistema las permita. */
  calm: boolean
}

export interface Saved {
  version: typeof VERSION
  profiles: Profile[]
  settings: Settings
}

const DEFAULT_SETTINGS: Settings = { calm: false }

export const EMPTY: Saved = { version: VERSION, profiles: [], settings: DEFAULT_SETTINGS }

export type ReadResult =
  | { kind: 'ok'; data: Saved }
  /** Hay partes ilegibles: `data` es lo que se ha podido rescatar. */
  | { kind: 'damaged'; data: Saved }
  /** Escritos por una versión posterior de Maty: no se deben tocar. */
  | { kind: 'newer' }

type Json = Record<string, unknown>

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isText = (value: unknown): value is string => typeof value === 'string' && value !== ''

function readModules(value: unknown) {
  const modules: Record<string, ModuleProgress> = {}
  if (!isObject(value)) return { modules, lossy: true }
  let lossy = false
  for (const [id, progress] of Object.entries(value)) {
    if (isObject(progress) && typeof progress.completed === 'boolean') {
      const completedAt = typeof progress.completedAt === 'string' ? progress.completedAt : null
      const { session, ...rest } = progress
      modules[id] = { ...rest, completed: progress.completed, completedAt }
      if (isSession(session)) modules[id].session = session
      else if (session !== undefined) lossy = true
    } else lossy = true
  }
  return { modules, lossy }
}

const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0

function readArithmetic(value: unknown) {
  const arithmetic: Arithmetic = {}
  if (value === undefined) return { arithmetic, lossy: false }
  if (!isObject(value)) return { arithmetic, lossy: true }
  let lossy = false
  for (const op of OPERATIONS) {
    const progress = value[op]
    if (progress === undefined) continue
    if (!isObject(progress) || !isCount(progress.attempted) || !isCount(progress.correct)) {
      lossy = true
      continue
    }
    const { session, ...rest } = progress
    arithmetic[op] = { ...rest, attempted: progress.attempted, correct: progress.correct }
    if (isAccountSession(session, op)) arithmetic[op].session = session
    else if (session !== undefined) lossy = true
  }
  return { arithmetic, lossy }
}

function readFacts(value: unknown) {
  const facts: Facts = {}
  if (value === undefined) return { facts, lossy: false }
  if (!isObject(value)) return { facts, lossy: true }
  let lossy = false
  for (const [key, hits] of Object.entries(value)) {
    if (FACT_KEYS.includes(key) && isCount(hits)) facts[key] = hits
    else lossy = true
  }
  return { facts, lossy }
}

function readAchievements(value: unknown) {
  const achievements: Record<string, Unlocked> = {}
  if (value === undefined) return { achievements, lossy: false }
  if (!isObject(value)) return { achievements, lossy: true }
  let lossy = false
  for (const [id, item] of Object.entries(value)) {
    if (isObject(item) && isText(item.unlockedAt) && typeof item.seen === 'boolean') {
      achievements[id] = { ...item, unlockedAt: item.unlockedAt, seen: item.seen }
    } else lossy = true
  }
  return { achievements, lossy }
}

function readLook(value: unknown) {
  const look: Look = { ...DEFAULT_LOOK }
  if (value === undefined) return { look, lossy: false }
  if (!isObject(value)) return { look, lossy: true }
  let lossy = false
  look.photo = value.photo === true
  for (const slot of SLOTS) {
    const id = value[slot]
    if (id === null || id === undefined) continue
    if (typeof id === 'string' && findReward(id)?.kind === slot) look[slot] = id
    else lossy = true
  }
  return { look, lossy }
}

function readSettings(value: unknown) {
  if (value === undefined) return { settings: DEFAULT_SETTINGS, lossy: false }
  if (!isObject(value)) return { settings: DEFAULT_SETTINGS, lossy: true }
  const settings: Settings = { ...value, calm: value.calm === true }
  return { settings, lossy: false }
}

function readProfiles(value: unknown, modulesOf: (profile: Json) => unknown) {
  const profiles: Profile[] = []
  if (!Array.isArray(value)) return { profiles, lossy: true }
  let lossy = false
  for (const item of value) {
    if (!isObject(item) || !isText(item.id) || !isText(item.name)) {
      lossy = true
      continue
    }
    const read = readModules(modulesOf(item))
    const practice = readArithmetic(item.arithmetic)
    const table = readFacts(item.facts)
    const earned = readAchievements(item.achievements)
    const worn = readLook(item.look)
    lossy ||= read.lossy || practice.lossy || table.lossy || earned.lossy || worn.lossy
    profiles.push({
      // Se conservan los campos desconocidos para no borrar nada al guardar.
      ...item,
      id: item.id,
      name: item.name,
      gender: item.gender === 'girl' || item.gender === 'boy' ? item.gender : null,
      color: isText(item.color) ? item.color : SWATCHES[0],
      course: COURSES.find((c) => c === item.course) ?? null,
      modules: read.modules,
      sound: item.sound !== false,
      subtraction: SUBTRACTION_METHODS.find((m) => m === item.subtraction) ?? SUBTRACTION_METHODS[0],
      arithmetic: practice.arithmetic,
      facts: table.facts,
      achievements: earned.achievements,
      look: worn.look,
      theme: findTheme(item.theme)?.id ?? DEFAULT_THEME.id,
    })
  }
  return { profiles, lossy }
}

/** Primera versión: `{ profiles, currentId, done: { [perfil]: módulos[] } }`. */
function migrateV1(value: Json): ReadResult {
  const done = isObject(value.done) ? value.done : {}
  const { profiles, lossy } = readProfiles(value.profiles, (profile) => {
    const ids = done[profile.id as string] ?? []
    if (!Array.isArray(ids)) return null
    return Object.fromEntries(ids.map((id) => [String(id), { completed: true, completedAt: null }]))
  })
  return { kind: lossy ? 'damaged' : 'ok', data: { version: VERSION, profiles, settings: DEFAULT_SETTINGS } }
}

export function readSaved(raw: string): ReadResult {
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return { kind: 'damaged', data: EMPTY }
  }
  if (!isObject(value)) return { kind: 'damaged', data: EMPTY }
  if (value.version === undefined) return migrateV1(value)
  if (typeof value.version === 'number' && value.version > VERSION) return { kind: 'newer' }
  // De la 2 en adelante cada versión solo añade campos con valor por defecto.
  if (![2, 3, 4, 5, 6, 7, VERSION].includes(value.version as number)) return { kind: 'damaged', data: EMPTY }

  const { profiles, lossy } = readProfiles(value.profiles, (profile) => profile.modules)
  const device = readSettings(value.settings)
  return { kind: lossy || device.lossy ? 'damaged' : 'ok', data: { version: VERSION, profiles, settings: device.settings } }
}

/** Un perfil sin nada practicado. */
const blankProgress = () => ({ modules: {}, arithmetic: {}, facts: {}, achievements: {}, look: DEFAULT_LOOK })

export const isComplete = (profile: Profile): profile is CompleteProfile =>
  profile.gender !== null && profile.course !== null

/** Crea el perfil o, si ya existe, actualiza sus datos sin tocar el progreso. */
export function saveProfile(data: Saved, id: string, details: ProfileDetails): Saved {
  const exists = data.profiles.some((p) => p.id === id)
  const profiles = exists
    ? data.profiles.map((p) => (p.id === id ? { ...p, ...details } : p))
    : [
        ...data.profiles,
        {
          id,
          ...details,
          sound: true,
          subtraction: SUBTRACTION_METHODS[0],
          theme: DEFAULT_THEME.id,
          ...blankProgress(),
        },
      ]
  return { ...data, profiles }
}

/** Marca un módulo como superado. Repetirlo conserva la primera fecha. */
export function completeModule(data: Saved, profileId: string, moduleId: string, date: string): Saved {
  const profiles = data.profiles.map((p) => {
    if (p.id !== profileId || p.modules[moduleId]?.completed) return p
    return { ...p, modules: { ...p.modules, [moduleId]: { completed: true, completedAt: date } } }
  })
  return { ...data, profiles }
}

/**
 * Autoguardado: anota dónde va un módulo (`null` lo cierra). Una serie superada
 * lo marca como completado en el mismo paso.
 */
export function saveSession(
  data: Saved,
  profileId: string,
  moduleId: string,
  session: Session | null,
  date: string,
): Saved {
  const profiles = data.profiles.map((p) => {
    if (p.id !== profileId) return p
    const { session: _old, ...progress } = p.modules[moduleId] ?? { completed: false, completedAt: null }
    const next: ModuleProgress = session ? { ...progress, session } : progress
    if (session && isPassed(session)) {
      next.completed = true
      next.completedAt ??= date
      next.bestScore = Math.max(next.bestScore ?? 0, score(session))
    }
    return { ...p, modules: { ...p.modules, [moduleId]: next } }
  })
  return { ...data, profiles }
}

const updateProfile = (data: Saved, profileId: string, change: (p: Profile) => Profile): Saved => ({
  ...data,
  profiles: data.profiles.map((p) => (p.id === profileId ? change(p) : p)),
})

/** Empieza de cero conservando el perfil y sus preferencias. */
export const resetProgress = (data: Saved, profileId: string) =>
  updateProfile(data, profileId, (p) => {
    // Un tema secreto se pierde con su logro.
    const theme = findTheme(p.theme)?.achievement ? DEFAULT_THEME.id : p.theme
    return { ...p, ...blankProgress(), theme }
  })

export const deleteProfile = (data: Saved, profileId: string): Saved => ({
  ...data,
  profiles: data.profiles.filter((p) => p.id !== profileId),
})

export const setCalm = (data: Saved, calm: boolean): Saved => ({ ...data, settings: { ...data.settings, calm } })

export const setSound = (data: Saved, profileId: string, sound: boolean) =>
  updateProfile(data, profileId, (p) => ({ ...p, sound }))

export const setSubtraction = (data: Saved, profileId: string, subtraction: SubtractionMethod) =>
  updateProfile(data, profileId, (p) => ({ ...p, subtraction }))

/**
 * Autoguardado de una cuenta resuelta: `session` ya incluye su resultado. La serie
 * terminada se cierra; los totales se conservan.
 */
export function recordAccount(
  data: Saved,
  profileId: string,
  op: Operation,
  session: AccountSession,
  correct: boolean,
): Saved {
  return updateProfile(data, profileId, (p) => {
    const { session: _old, ...totals } = p.arithmetic[op] ?? { attempted: 0, correct: 0 }
    const next: OperationProgress = {
      ...totals,
      attempted: totals.attempted + 1,
      correct: totals.correct + (correct ? 1 : 0),
    }
    if (session.results.length < SERIES) next.session = session
    return { ...p, arithmetic: { ...p.arithmetic, [op]: next } }
  })
}

/** Autoguardado de un resultado de la tabla. Un fallo no quita lo conseguido. */
export function recordFact(data: Saved, profileId: string, a: number, b: number, correct: boolean): Saved {
  if (!correct) return data
  const key = factKey(a, b)
  return updateProfile(data, profileId, (p) => ({
    ...p,
    facts: { ...p.facts, [key]: Math.min(MASTERY, (p.facts[key] ?? 0) + 1) },
  }))
}

/** Anota, sin celebrar todavía, los logros que el perfil ya se ha ganado. */
export function unlockAchievements(data: Saved, profileId: string, date: string): Saved {
  const profile = data.profiles.find((p) => p.id === profileId)
  if (!profile) return data
  const earned = ACHIEVEMENTS.filter((a) => !profile.achievements[a.id] && isEarned(profile, a))
  if (earned.length === 0) return data
  const added = Object.fromEntries(earned.map((a) => [a.id, { unlockedAt: date, seen: false }]))
  return updateProfile(data, profileId, (p) => ({ ...p, achievements: { ...p.achievements, ...added } }))
}

/** Los logros que faltan por celebrar, en el orden del catálogo. */
export const unseenAchievements = (profile: Profile) =>
  ACHIEVEMENTS.filter((a) => profile.achievements[a.id]?.seen === false)

export function markSeen(data: Saved, profileId: string, ids: string[]): Saved {
  return updateProfile(data, profileId, (p) => {
    const achievements = { ...p.achievements }
    for (const id of ids) if (achievements[id]) achievements[id] = { ...achievements[id], seen: true }
    return { ...p, achievements }
  })
}

export const hasReward = (profile: Profile, rewardId: string) =>
  ACHIEVEMENTS.some((a) => a.reward === rewardId && profile.achievements[a.id])

/** Pone o quita una recompensa conseguida. */
export function wearReward(data: Saved, profileId: string, rewardId: string): Saved {
  const reward = findReward(rewardId)
  if (!reward) return data
  return updateProfile(data, profileId, (p) =>
    hasReward(p, rewardId) ? { ...p, look: toggleLook(p.look, reward) } : p,
  )
}

export function setTheme(data: Saved, profileId: string, themeId: string): Saved {
  const theme = findTheme(themeId)
  if (!theme) return data
  return updateProfile(data, profileId, (p) =>
    isThemeUnlocked(theme, p.achievements) ? { ...p, theme: theme.id } : p,
  )
}

/** Cierra la celebración de un logro y estrena lo que trae: recompensa y, si lo hay, tema. */
export function adoptAchievement(data: Saved, profileId: string, achievementId: string): Saved {
  const achievement = ACHIEVEMENTS.find((a) => a.id === achievementId)
  const reward = achievement && findReward(achievement.reward)
  if (!reward) return data
  const worn = updateProfile(markSeen(data, profileId, [achievementId]), profileId, (p) =>
    hasReward(p, reward.id) && !isEquipped(p.look, reward) ? { ...p, look: toggleLook(p.look, reward) } : p,
  )
  const theme = themeOf(achievementId)
  return theme ? setTheme(worn, profileId, theme.id) : worn
}

export const completedIds = (profile: Profile) =>
  Object.keys(profile.modules).filter((id) => profile.modules[id].completed)
