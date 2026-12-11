import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import SummaryPage from './SummaryPage'
import { IMPORTANT_RESOURCE } from './constants/data'

describe('SummaryPage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders each resource as a list item keyed by URL', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(<SummaryPage />)

    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(IMPORTANT_RESOURCE.length)

    for (const resource of IMPORTANT_RESOURCE) {
      expect(
        screen.getByRole('link', { name: resource.label })
      ).toHaveAttribute('href', resource.url)
    }

    expect(consoleError).not.toHaveBeenCalled()
  })
})
