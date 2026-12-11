import { act, render, screen, waitFor } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'

import type { Permission } from '@/shared/types/permission'

import { RoleGuard } from './RoleGuard'

const ALLOWED_PERMISSION: Permission = { action: 'R', subject: 'admin' }
const DENIED_PERMISSION: Permission = { action: 'R', subject: 'reports' }

const renderGuard = (
  permission: Permission,
  initialEntries: string[] = ['/admin']
) => {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <div>Home</div>,
      },
      {
        path: '/previous',
        element: <div>Previous</div>,
      },
      {
        path: '/admin',
        element: (
          <RoleGuard requiredPermission={permission}>
            <div>Admin Page</div>
          </RoleGuard>
        ),
      },
    ],
    {
      initialEntries,
      initialIndex: initialEntries.length - 1,
    }
  )

  return {
    router,
    ...render(<RouterProvider router={router} />),
  }
}

describe('RoleGuard', () => {
  it('renders children when the placeholder ability includes the subject', () => {
    renderGuard(ALLOWED_PERMISSION)

    expect(screen.getByText('Admin Page')).toBeInTheDocument()
  })

  it('replaces the forbidden route with / when access is denied', async () => {
    const { router } = renderGuard(DENIED_PERMISSION)

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/')
    })

    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.queryByText('Admin Page')).not.toBeInTheDocument()
  })

  it('does not send Back to the forbidden route after a denied redirect', async () => {
    const { router } = renderGuard(DENIED_PERMISSION, ['/previous', '/admin'])

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/')
    })

    await act(async () => {
      await router.navigate(-1)
    })

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/previous')
    })

    expect(screen.getByText('Previous')).toBeInTheDocument()
    expect(screen.queryByText('Admin Page')).not.toBeInTheDocument()
  })
})
