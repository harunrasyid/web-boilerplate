import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('design system CSS fonts', () => {
  const indexCss = readFileSync(join(import.meta.dirname, 'index.css'), 'utf8')
  const themeACss = readFileSync(
    join(import.meta.dirname, 'themes/theme-a.css'),
    'utf8'
  )
  const themeBCss = readFileSync(
    join(import.meta.dirname, 'themes/theme-b.css'),
    'utf8'
  )
  const themeCCss = readFileSync(
    join(import.meta.dirname, 'themes/theme-c.css'),
    'utf8'
  )

  it('self-hosts PT Sans in Product A (default) and Product C', () => {
    expect(indexCss).toContain("@import './themes/theme-a.css'")
    expect(themeACss).toContain("@import '@fontsource/pt-sans/400.css'")
    expect(themeCCss).toContain("@import '@fontsource/pt-sans/400.css'")
  })

  it('self-hosts Plus Jakarta Sans in Product B', () => {
    expect(themeBCss).toContain(
      "@import '@fontsource/plus-jakarta-sans/400.css'"
    )
  })

  it('does not load Google Fonts in any entry or theme stylesheet', () => {
    for (const css of [indexCss, themeACss, themeBCss, themeCCss]) {
      expect(css).not.toMatch(/fonts\.googleapis\.com/)
      expect(css).not.toMatch(/fonts\.gstatic\.com/)
    }
  })
})
