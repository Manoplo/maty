import { EMPTY, readSaved, type Saved } from './saved-data.ts'

export const KEY = 'maty:data'
/** Clave de la primera versión. Se lee para migrar y no se borra. */
export const LEGACY_KEY = 'maty:v1'
export const BACKUP_KEY = 'maty:backup'

export type Status =
  | 'ok'
  /** Había datos dañados: se ha guardado una copia y se sigue con lo rescatado. */
  | 'recovered'
  /** No se puede guardar sin riesgo: la sesión funciona solo en memoria. */
  | 'unsaved'
  /** Los datos son de una versión posterior: no se escribe nada. */
  | 'newer'

export interface Loaded {
  data: Saved
  status: Status
}

export type Store = Pick<Storage, 'getItem' | 'setItem'>

// El mero acceso a `localStorage` puede lanzar si el navegador lo bloquea.
const browserStore: Store = {
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
}

/** Copia unos datos dañados en un hueco libre. No repite una copia ya hecha. */
function backup(store: Store, raw: string): boolean {
  try {
    for (let n = 1; ; n++) {
      const key = `${BACKUP_KEY}-${n}`
      const existing = store.getItem(key)
      if (existing === raw) return true
      if (existing === null) {
        store.setItem(key, raw)
        return true
      }
    }
  } catch {
    return false
  }
}

export function load(store: Store = browserStore): Loaded {
  let raw: string | null
  try {
    raw = store.getItem(KEY) ?? store.getItem(LEGACY_KEY)
  } catch {
    return { data: EMPTY, status: 'unsaved' }
  }
  if (raw === null) return { data: EMPTY, status: 'ok' }

  const result = readSaved(raw)
  if (result.kind === 'newer') return { data: EMPTY, status: 'newer' }
  if (result.kind === 'ok') return { data: result.data, status: 'ok' }
  return { data: result.data, status: backup(store, raw) ? 'recovered' : 'unsaved' }
}

/**
 * Aplica un cambio y lo guarda. Parte de lo último almacenado para que otra
 * pestaña abierta no pierda su progreso.
 */
export function commit(current: Loaded, apply: (data: Saved) => Saved, store: Store = browserStore): Loaded {
  if (current.status === 'newer') return current
  if (current.status === 'unsaved') return { ...current, data: apply(current.data) }

  const stored = load(store)
  if (stored.status === 'newer') return stored
  if (stored.status === 'unsaved') return { data: apply(current.data), status: 'unsaved' }

  const useStored = stored.status === 'ok' && stored.data.profiles.length > 0
  const data = apply(useStored ? stored.data : current.data)
  try {
    store.setItem(KEY, JSON.stringify(data))
  } catch {
    return { data, status: 'unsaved' }
  }
  return { data, status: current.status === 'recovered' ? 'recovered' : stored.status }
}
