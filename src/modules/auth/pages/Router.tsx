/**
 * Auth module routes. Discovered by `src/core/router/Router.tsx`.
 * Always use lazy loading for page components.
 */
import { lazy } from 'react'
import type { RouteObject } from 'react-router'

import { ROUTES } from '@/shared/constants/routes'

const LoginPage = lazy(() => import('./login-page'))
const RegisterPage = lazy(() => import('./register-page'))

const authRoutes: RouteObject[] = [
  {
    path: ROUTES.auth.login,
    element: <LoginPage />,
    handle: { public: true },
  },
  {
    path: ROUTES.auth.register,
    element: <RegisterPage />,
    handle: { public: true },
  },
]

export default authRoutes
