import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'

import type { Theme } from '@/shared/types/theme'

import { ToggleTheme } from './ToggleTheme'

const meta: Meta<typeof ToggleTheme> = {
  title: 'Shared/ToggleTheme',
  component: ToggleTheme,
  argTypes: {
    theme: {
      control: { type: 'radio' },
      options: ['light', 'dark'],
    },
    toggleTheme: {
      action: 'toggleTheme',
    },
  },
}

export default meta
type Story = StoryObj<typeof ToggleTheme>

/* Static light version */
export const Light: Story = {
  args: {
    theme: 'light',
    toggleTheme: () => {},
  },
}

/* Static dark version */
export const Dark: Story = {
  args: {
    theme: 'dark',
    toggleTheme: () => {},
  },
}

/* Interactive version with radio control */
export const Interactive: Story = {
  args: {
    theme: 'light',
  },

  render: (args) => {
    const [theme, setTheme] = useState<Theme>(args.theme)

    useEffect(() => {
      setTheme(args.theme)
    }, [args.theme])

    const toggleTheme = () => {
      const nextTheme: Theme = theme === 'light' ? 'dark' : 'light'
      setTheme(nextTheme)

      args.theme = nextTheme
    }

    return (
      <ToggleTheme
        theme={theme}
        toggleTheme={toggleTheme}
      />
    )
  },
}
