# Shared Components

This directory contains **reusable UI components** that can be used across any module in the application.

## Purpose

Shared components are:

- **Generic and reusable** - Not tied to specific business logic
- **Used across modules** - Needed in 2+ different features
- **Presentation-focused** - Primarily concerned with UI, not business logic

## Current Components

### `toggle-theme/`

A theme switcher component that allows users to toggle between light and dark modes.

## Component Criteria

A component belongs in `/src/shared/components` when:

- ✅ It's used (or will be used) in multiple modules
- ✅ It's generic and configurable via props
- ✅ It has no module-specific business logic
- ✅ It's primarily presentational

A component should stay in a module when:

- ❌ It's only used in one module
- ❌ It contains module-specific business logic
- ❌ It's tightly coupled to a specific feature

## Example Shared Components

Common types of shared components:

```
components/
├── toggle-theme/           # Theme switcher
├── data-table/             # Generic table component
├── modal/                  # Reusable modal
├── form-field/             # Form input wrapper
├── loading-spinner/        # Loading indicator
├── error-boundary/         # Error handling
└── breadcrumbs/            # Navigation breadcrumbs
```

## Component Structure

Each component should follow this pattern:

```
component-name/
├── ComponentName.tsx       # Main component
├── ComponentName.test.tsx  # Tests
├── component-name.types.ts # TypeScript types
├── index.ts                # Barrel export
└── README.md               # Documentation (optional)
```

## Best Practices

- **Make components configurable** - Use props for customization
- **Keep them generic** - Avoid hardcoding module-specific values
- **Document props** - Use TypeScript and JSDoc
- **Test thoroughly** - Shared components impact many features
- **Use composition** - Build complex components from simple ones
- **Export cleanly** - Use barrel exports (`index.ts`)

## Usage Example

```tsx
import { ToggleTheme } from '@/shared/components/toggle-theme'

export const MyPage = () => {
  const theme = useTheme()

  return (
    <div>
      <ToggleTheme {...theme} />
    </div>
  )
}
```

## Related

- [`/src/shared`](../README.md) - Shared resources overview
- [`/src/shared/shadcn/components/ui`](../shadcn/components/ui/README.md) - shadcn UI components
