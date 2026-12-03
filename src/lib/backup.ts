import { readSaved, type Saved } from './saved-data.ts'

export const serializeBackup = (data: Saved) => JSON.stringify(data, null, 2)

const two = (n: number) => String(n).padStart(2, '0')

export const backupFileName = (date: Date) =>
  `maty-copia-${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}.json`

export type BackupResult =
  | { kind: 'ok'; data: Saved }
  /** No es una copia de Maty, está dañada o no tiene ningún perfil. */
  | { kind: 'invalid' }
  /** Hecha con una versión posterior de Maty. */
  | { kind: 'newer' }

/** Al importar no se rescata a medias: una copia entra entera o no entra. */
export function readBackup(text: string): BackupResult {
  const result = readSaved(text)
  if (result.kind === 'newer') return { kind: 'newer' }
  if (result.kind === 'damaged' || result.data.profiles.length === 0) return { kind: 'invalid' }
  return { kind: 'ok', data: result.data }
}
