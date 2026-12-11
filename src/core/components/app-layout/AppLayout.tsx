import { Outlet } from 'react-router'

import { ToggleTheme } from '@/shared/components/toggle-theme'
import { useTheme } from '@/shared/hooks/useTheme'

export const AppLayout = () => {
  const theme = useTheme()

  return (
    <div className="flex h-screen w-screen bg-background-default">
      <main className="flex-1">
        <Outlet />
      </main>

      <div className="absolute left-4 bottom-4">
        <ToggleTheme {...theme} />
      </div>
    </div>
  )
}
