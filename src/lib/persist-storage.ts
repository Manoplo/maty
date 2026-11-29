/**
 * Pide al navegador que no borre el progreso. Solo con Maty instalada, para no
 * mostrar avisos de permisos a quien la abre en una pestaña.
 */
export function persistStorage() {
  if (!window.matchMedia('(display-mode: standalone)').matches) return
  navigator.storage?.persist?.().catch(() => {})
}
