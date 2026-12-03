import { themeVariables, type Theme } from '../data/themes.ts'

/** Pinta la aplicación entera, barra del navegador incluida, con un tema. */
export function applyTheme(theme: Theme) {
  const { style } = document.documentElement
  for (const [name, value] of Object.entries(themeVariables(theme))) style.setProperty(name, value)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.palette.water)
}
