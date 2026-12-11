/**
 * Root router: discovers module `pages/Router.tsx` files and composes
 * public vs protected trees (fail-closed unless `handle.public === true`).
 */
import { Suspense } from 'react'
import {
  type RouteObject,
  RouterProvider,
  createBrowserRouter,
} from 'react-router'

import { AppLayout } from '@/core/components/app-layout'
import { ProtectedRoute } from '@/core/routes/protected-route'
import { splitModuleRoutes } from '@/core/routes/split-module-routes'
import { ROUTES } from '@/shared/constants/routes'

const modulesRoutes = import.meta.glob('../../modules/**/pages/Router.tsx', {
  eager: true,
}) as Record<string, { default: RouteObject[] }>

const routes = Object.values(modulesRoutes).flatMap((mod) => mod.default ?? [])

const { publicRoutes, protectedRoutes } = splitModuleRoutes(routes)

/**
 * Suspense fallback component
 * TODO: replace with your own full page loading component
 */
function FullPageLoader() {
  return <div>Loading application...</div>
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      ...publicRoutes,
      {
        element: <ProtectedRoute />,
        children: [...protectedRoutes],
      },
      {
        path: ROUTES.notFound,
        element: <div>404 Not Found</div>,
      },
    ],
  },
])

export function AppRouter() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default AppRouter
