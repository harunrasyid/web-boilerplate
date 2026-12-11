/**
 * Central path constants. Module `pages/Router.tsx` files and navigation
 * should reference these instead of inlining path strings.
 */
export const ROUTES = {
  home: '/',
  dashboard: {
    /** Authenticated home alias (same layout as `/dashboard`). */
    root: '/',
    path: '/dashboard',
    /** Relative child under either dashboard layout parent. */
    admin: 'admin',
  },
  auth: {
    login: '/login',
    register: '/register',
  },
  notFound: '*',
} as const
