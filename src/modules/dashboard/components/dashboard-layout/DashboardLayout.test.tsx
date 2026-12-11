import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { RouteObject } from 'react-router'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'

import { DashboardLayout } from './DashboardLayout'

/**
 * Mirrors `src/modules/dashboard/pages/Router.tsx`: the same children under `/` and `/dashboard`.
 */
const dashboardChildren: RouteObject[] = [
  {
    index: true,
    element: <div>Dashboard Page</div>,
  },
  {
    path: 'admin',
    element: <div>Admin Page</div>,
  },
]

const dashboardRoutes: RouteObject[] = [
  {
    path: '/',
    element: <DashboardLayout />,
    children: dashboardChildren,
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: dashboardChildren,
  },
]

const renderWithRouter = (initialPath: string) => {
  const router = createMemoryRouter(dashboardRoutes, {
    initialEntries: [initialPath],
  })

  return {
    router,
    ...render(<RouterProvider router={router} />),
  }
}

describe('DashboardLayout', () => {
  it('renders header title', () => {
    renderWithRouter('/dashboard')

    expect(screen.getByText('Web Boilerplate')).toBeInTheDocument()
  })

  it.each([
    { path: '/', dashboardHref: '/', adminHref: '/admin' },
    { path: '/admin', dashboardHref: '/', adminHref: '/admin' },
    {
      path: '/dashboard',
      dashboardHref: '/dashboard',
      adminHref: '/dashboard/admin',
    },
    {
      path: '/dashboard/admin',
      dashboardHref: '/dashboard',
      adminHref: '/dashboard/admin',
    },
  ])(
    'resolves nav hrefs for $path to the same parent tree',
    ({ path, dashboardHref, adminHref }) => {
      renderWithRouter(path)

      expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
        'href',
        dashboardHref
      )
      expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute(
        'href',
        adminHref
      )
    }
  )

  it('renders outlet content for the dashboard index', () => {
    renderWithRouter('/dashboard')

    expect(screen.getByText('Dashboard Page')).toBeInTheDocument()
  })

  it('renders outlet content for /admin', () => {
    renderWithRouter('/admin')

    expect(screen.getByText('Admin Page')).toBeInTheDocument()
  })

  it('renders outlet content for /dashboard/admin', () => {
    renderWithRouter('/dashboard/admin')

    expect(screen.getByText('Admin Page')).toBeInTheDocument()
  })

  it('marks the Dashboard NavLink active on the parent index', () => {
    renderWithRouter('/dashboard')

    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(screen.getByRole('link', { name: 'Admin' })).not.toHaveAttribute(
      'aria-current'
    )
  })

  it('marks the Admin NavLink active on the admin child', () => {
    renderWithRouter('/dashboard/admin')

    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute(
      'aria-current'
    )
    expect(screen.getByRole('link', { name: 'Admin' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('stays on the /dashboard tree when opening Admin', async () => {
    const user = userEvent.setup()
    const { router } = renderWithRouter('/dashboard')

    await user.click(screen.getByRole('link', { name: 'Admin' }))

    expect(router.state.location.pathname).toBe('/dashboard/admin')
    expect(screen.getByText('Admin Page')).toBeInTheDocument()
  })

  it('stays on the / tree when opening Admin', async () => {
    const user = userEvent.setup()
    const { router } = renderWithRouter('/')

    await user.click(screen.getByRole('link', { name: 'Admin' }))

    expect(router.state.location.pathname).toBe('/admin')
    expect(screen.getByText('Admin Page')).toBeInTheDocument()
  })
})
