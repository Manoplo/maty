/** Entrega un texto como archivo descargado, sin salir del dispositivo. */
export function downloadText(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: name })
  link.click()
  // Se libera más tarde: algunos navegadores aún no han empezado a descargar.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
