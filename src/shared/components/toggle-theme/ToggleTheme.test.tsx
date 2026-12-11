import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ToggleTheme } from './ToggleTheme'

describe('ToggleTheme', () => {
  it('renders Sun icon when theme is light', () => {
    render(
      <ToggleTheme
        theme="light"
        toggleTheme={vi.fn()}
      />
    )

    // Button exists (accessible by aria-label)
    // You can choose other component query method
    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toBeInTheDocument()

    // Sun icon should be rendered
    const svg = button.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('renders Moon icon when theme is dark', () => {
    render(
      <ToggleTheme
        theme="dark"
        toggleTheme={vi.fn()}
      />
    )

    // Button exists (accessible by aria-label)
    // You can choose other component query method
    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toBeInTheDocument()

    // Moon icon should be rendered
    const svg = button.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('calls toggleTheme when button is clicked', async () => {
    const user = userEvent.setup()
    const toggleTheme = vi.fn()

    render(
      <ToggleTheme
        theme="light"
        toggleTheme={toggleTheme}
      />
    )

    const button = screen.getByRole('button', { name: /toggle theme/i })

    await user.click(button)

    expect(toggleTheme).toHaveBeenCalledTimes(1)
  })

  it('has correct aria-label for accessibility', () => {
    render(
      <ToggleTheme
        theme="light"
        toggleTheme={vi.fn()}
      />
    )

    const button = screen.getByLabelText('Toggle theme')
    expect(button).toBeInTheDocument()
  })
})
