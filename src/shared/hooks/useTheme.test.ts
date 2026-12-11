import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { resolveTheme, useTheme } from './useTheme'

function stubMatchMedia(matches: boolean) {
  window.matchMedia = (query: string) =>
    ({
      matches,
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false
      },
    }) as MediaQueryList
}

describe('resolveTheme', () => {
  afterEach(() => {
    localStorage.removeItem('theme')
    stubMatchMedia(false)
  })

  it('uses a stored light or dark value', () => {
    localStorage.setItem('theme', 'dark')
    expect(resolveTheme()).toBe('dark')
  })

  it('ignores invalid stored values and uses prefers-color-scheme', () => {
    localStorage.setItem('theme', 'system')
    stubMatchMedia(true)
    expect(resolveTheme()).toBe('dark')

    stubMatchMedia(false)
    expect(resolveTheme()).toBe('light')
  })
})

describe('useTheme', () => {
  afterEach(() => {
    localStorage.removeItem('theme')
    document.documentElement.classList.remove('dark')
    stubMatchMedia(false)
  })

  it('applies the dark class during layout, not only after paint', () => {
    localStorage.setItem('theme', 'dark')

    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('toggles the html class and persists the next theme', () => {
    localStorage.setItem('theme', 'light')

    const { result } = renderHook(() => useTheme())

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.theme).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')
  })
})
