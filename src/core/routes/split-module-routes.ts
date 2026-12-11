import type { RouteObject } from 'react-router'

/**
 * Route metadata for fail-closed classification in core/router/Router.tsx.
 * Routes are protected unless they explicitly opt out with `public: true`.
 */
export type RouteHandle = {
  public?: boolean
}

export function handleOf(route: RouteObject): RouteHandle | undefined {
  return route.handle as RouteHandle | undefined
}

export function isPublicModuleRoute(route: RouteObject): boolean {
  return handleOf(route)?.public === true
}

export type SplitModuleRoutesResult = {
  publicRoutes: RouteObject[]
  protectedRoutes: RouteObject[]
}

/**
 * Splits auto-discovered module routes into public vs protected (fail-closed).
 * Missing handle or `public` not true → protected.
 */
export function splitModuleRoutes(
  routes: RouteObject[]
): SplitModuleRoutesResult {
  const publicRoutes: RouteObject[] = []
  const protectedRoutes: RouteObject[] = []

  for (const route of routes) {
    if (isPublicModuleRoute(route)) {
      publicRoutes.push(route)
    } else {
      protectedRoutes.push(route)
    }
  }

  return { publicRoutes, protectedRoutes }
}
