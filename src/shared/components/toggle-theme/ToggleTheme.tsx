import { MoonIcon, SunIcon } from '@phosphor-icons/react'

import { Button } from '@/shared/vendors/shadcn/components/ui/button'

import type { ToggleThemeProps } from './toggle-theme-props'

export const ToggleTheme = ({ theme, toggleTheme }: ToggleThemeProps) => {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="bg-button-primary hover:bg-button-primary-hover">
      {theme === 'light' ? (
        <SunIcon
          aria-hidden
          className="size-5 text-neutral-100"
        />
      ) : (
        <MoonIcon
          aria-hidden
          className="size-5 text-neutral-100"
        />
      )}
    </Button>
  )
}
