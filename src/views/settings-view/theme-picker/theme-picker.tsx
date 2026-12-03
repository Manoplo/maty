import { isThemeUnlocked, THEMES } from '../../../data/themes'
import type { CompleteProfile } from '../../../lib/saved-data'
import { ThemeCard } from './theme-card/theme-card'
import './theme-picker.css'

export function ThemePicker({ profile, onTheme }: { profile: CompleteProfile; onTheme: (themeId: string) => void }) {
  return (
    <ul className="theme-picker">
      {THEMES.map((theme) => (
        <ThemeCard
          key={theme.id}
          theme={theme}
          locked={!isThemeUnlocked(theme, profile.achievements)}
          chosen={theme.id === profile.theme}
          onChoose={() => onTheme(theme.id)}
        />
      ))}
    </ul>
  )
}
