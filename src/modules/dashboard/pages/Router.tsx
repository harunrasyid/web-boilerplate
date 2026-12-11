/**
 * Dashboard module routes. Discovered by `src/core/router/Router.tsx`.
 * Supports nested routing, path aliases, and RoleGuard on leaf routes.
 */
import { lazy } from 'react'
import type { RouteObject } from 'react-router'

import { RoleGuard } from '@/core/routes/role-guard'
import { ROUTES } from '@/shared/constants/routes'

import { DashboardLayout } from '../components/dashboard-layout'

const SummaryPage = lazy(() => import('./summary-page'))
const AdminPage = lazy(() => import('./admin-page'))

const dashboardChildren: RouteObject[] = [
  {
    index: true,
    element: <SummaryPage />,
  },
  {
    path: ROUTES.dashboard.admin,
    element: (
      <RoleGuard requiredPermission={{ action: 'R', subject: 'admin' }}>
        <AdminPage />
      </RoleGuard>
    ),
  },
]

const dashboardRoutes: RouteObject[] = [
  {
    path: ROUTES.dashboard.root,
    element: <DashboardLayout />,
    children: dashboardChildren,
  },
  {
    path: ROUTES.dashboard.path,
    element: <DashboardLayout />,
    children: dashboardChildren,
  },
]

export default dashboardRoutes
