import type { Theme } from '@/shared/types/theme'

export interface ToggleThemeProps {
  theme: Theme
  toggleTheme: () => void
}
