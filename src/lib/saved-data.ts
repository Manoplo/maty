import { COURSES, type Course } from '../data/curriculum.ts'
import { SWATCHES } from '../data/swatches.ts'

/** Súbela al cambiar la forma de los datos y añade la migración en `readSaved`. */
export const VERSION = 2

export type Gender = 'girl' | 'boy'

export interface ModuleProgress {
  completed: boolean
  completedAt: string | null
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
}

export type CompleteProfile = Profile & ProfileDetails

export interface Saved {
  version: typeof VERSION
  profiles: Profile[]
}

export const EMPTY: Saved = { version: VERSION, profiles: [] }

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
      modules[id] = { ...progress, completed: progress.completed, completedAt }
    } else lossy = true
  }
  return { modules, lossy }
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
    lossy ||= read.lossy
    profiles.push({
      // Se conservan los campos desconocidos para no borrar nada al guardar.
      ...item,
      id: item.id,
      name: item.name,
      gender: item.gender === 'girl' || item.gender === 'boy' ? item.gender : null,
      color: isText(item.color) ? item.color : SWATCHES[0],
      course: COURSES.find((c) => c === item.course) ?? null,
      modules: read.modules,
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
  return { kind: lossy ? 'damaged' : 'ok', data: { version: VERSION, profiles } }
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
  if (value.version !== VERSION) return { kind: 'damaged', data: EMPTY }

  const { profiles, lossy } = readProfiles(value.profiles, (profile) => profile.modules)
  return { kind: lossy ? 'damaged' : 'ok', data: { version: VERSION, profiles } }
}

export const isComplete = (profile: Profile): profile is CompleteProfile =>
  profile.gender !== null && profile.course !== null

/** Crea el perfil o, si ya existe, actualiza sus datos sin tocar el progreso. */
export function saveProfile(data: Saved, id: string, details: ProfileDetails): Saved {
  const exists = data.profiles.some((p) => p.id === id)
  const profiles = exists
    ? data.profiles.map((p) => (p.id === id ? { ...p, ...details } : p))
    : [...data.profiles, { id, ...details, modules: {} }]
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

export const completedIds = (profile: Profile) =>
  Object.keys(profile.modules).filter((id) => profile.modules[id].completed)
