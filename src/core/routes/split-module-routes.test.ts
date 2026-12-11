import type { RouteObject } from 'react-router'
import { describe, expect, it } from 'vitest'

import authRoutes from '@/modules/auth/pages/Router'
import dashboardRoutes from '@/modules/dashboard/pages/Router'

import { isPublicModuleRoute, splitModuleRoutes } from './split-module-routes'

describe('splitModuleRoutes', () => {
  it('treats routes without handle as protected (fail-closed)', () => {
    const routes: RouteObject[] = [{ path: '/app' }]
    const { publicRoutes, protectedRoutes } = splitModuleRoutes(routes)

    expect(publicRoutes).toHaveLength(0)
    expect(protectedRoutes).toHaveLength(1)
    expect(protectedRoutes[0]?.path).toBe('/app')
  })

  it('treats handle.public === true as public', () => {
    const routes: RouteObject[] = [{ path: '/login', handle: { public: true } }]
    const { publicRoutes, protectedRoutes } = splitModuleRoutes(routes)

    expect(publicRoutes).toHaveLength(1)
    expect(protectedRoutes).toHaveLength(0)
  })

  it('treats handle.public false or missing public key as protected', () => {
    const routes: RouteObject[] = [
      { path: '/a', handle: { public: false } },
      { path: '/b', handle: {} },
    ]
    const { publicRoutes, protectedRoutes } = splitModuleRoutes(routes)

    expect(publicRoutes).toHaveLength(0)
    expect(protectedRoutes).toHaveLength(2)
  })
})

describe('module route classification contract', () => {
  it('classifies auth routes as public', () => {
    for (const route of authRoutes) {
      expect(isPublicModuleRoute(route)).toBe(true)
      expect(route.path).toMatch(/^\/(login|register)$/)
    }
  })

  it('classifies dashboard top-level routes as protected', () => {
    for (const route of dashboardRoutes) {
      expect(isPublicModuleRoute(route)).toBe(false)
    }

    const paths = dashboardRoutes.map((r) => r.path)
    expect(paths).toContain('/')
    expect(paths).toContain('/dashboard')
  })

  it('assembled split matches auth public and dashboard protected', () => {
    const all = [...authRoutes, ...dashboardRoutes]
    const { publicRoutes, protectedRoutes } = splitModuleRoutes(all)

    expect(publicRoutes.map((r) => r.path).sort()).toEqual([
      '/login',
      '/register',
    ])
    expect(protectedRoutes.map((r) => r.path).sort()).toEqual([
      '/',
      '/dashboard',
    ])
  })
})
