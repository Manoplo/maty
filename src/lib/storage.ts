export interface Profile {
  id: string
  name: string
  color: string
}

export interface Saved {
  profiles: Profile[]
  currentId: string | null
  done: Record<string, string[]>
}

const KEY = 'maty:v1'
const EMPTY: Saved = { profiles: [], currentId: null, done: {} }

export function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY
  } catch {
    return EMPTY
  }
}

export function save(s: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* sin almacenamiento: la sesión sigue funcionando */
  }
}
