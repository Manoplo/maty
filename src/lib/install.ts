/** Instalación de Maty como aplicación. */
export type InstallState =
  /** Ya se está usando instalada. */
  | 'installed'
  /** El navegador deja instalarla con un botón. */
  | 'ready'
  /** Solo desde los menús del navegador. */
  | 'manual'

/** Aviso de Chrome y Edge; no está en los tipos del DOM. */
interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>
}

let pending: InstallPrompt | null = null
let installed = false
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

/** El aviso llega nada más cargar: hay que escucharlo desde el arranque. */
export function watchInstall() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    pending = event as InstallPrompt
    notify()
  })
  window.addEventListener('appinstalled', () => {
    installed = true
    pending = null
    notify()
  })
}

export function subscribeInstall(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function installState(): InstallState {
  if (installed || window.matchMedia('(display-mode: standalone)').matches) return 'installed'
  return pending ? 'ready' : 'manual'
}

/** El aviso solo se puede usar una vez. */
export async function install() {
  const prompt = pending
  pending = null
  await prompt?.prompt()
  notify()
}
