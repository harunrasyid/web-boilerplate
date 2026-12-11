# ToggleTheme Component

A **theme switcher component** that allows users to toggle between light and dark modes.

## Purpose

This component provides:

- Visual theme switching UI
- Integration with the theme management system
- Customizable appearance via props

## Files

- `ToggleTheme.tsx` - Main component
- `ToggleTheme.stories.tsx` - Storybook stories
- `toggle-theme-props.ts` - TypeScript types
- `index.ts` - Export file

## Usage

```tsx
import { ToggleTheme } from '@/shared/components/toggle-theme'
import { useTheme } from '@/shared/hooks/useTheme'

export const MyComponent = () => {
  const theme = useTheme()

  return <ToggleTheme {...theme} />
}
```

## Props

The component receives theme state and controls from the `useTheme` hook:

```tsx
interface ToggleThemeProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}
```

## Integration

This component works with:

- **`useTheme` hook** - Provides theme state and `toggleTheme`
- **shadcn Button** - Uses the UI button component
- **Theme system** - Applies theme to the entire application

## Customization

To customize the theme toggle:

1. **Change the button style** - Modify the Button props
2. **Add more themes** - Extend to support additional themes (e.g., system preference)
3. **Change icons** - Update the sun/moon icons
4. **Add animations** - Enhance with transition effects

## Example Customization

```tsx
// Add system theme option
export const ToggleTheme = ({ theme, setTheme }) => {
  const themes = ['light', 'dark', 'system']

  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value)}>
      {themes.map((t) => (
        <option
          key={t}
          value={t}>
          {t}
        </option>
      ))}
    </select>
  )
}
```

## Related

- [`/src/shared/hooks`](../../hooks/README.md) - useTheme hook
- [`/src/shared/shadcn/components/ui`](../../shadcn/components/ui/README.md) - Button component
