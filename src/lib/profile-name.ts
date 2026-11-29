export const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ')

/** Forma comparable de un nombre: sin mayúsculas, tildes ni espacios. La ñ se respeta. */
export const nameKey = (name: string) =>
  name
    .toLocaleLowerCase('es')
    .normalize('NFD')
    // U+0303 es la virgulilla de la ñ y queda fuera del rango.
    .replace(/[̀-̂̄-ͯ]|\s/g, '')
    .normalize('NFC')

/** `own` es el perfil que se está editando: puede conservar su nombre. */
export function isNameTaken(
  name: string,
  profiles: { id: string; name: string }[],
  own?: { id: string; name: string },
): boolean {
  const key = nameKey(name)
  if (own && nameKey(own.name) === key) return false
  return profiles.some((p) => p.id !== own?.id && nameKey(p.name) === key)
}
