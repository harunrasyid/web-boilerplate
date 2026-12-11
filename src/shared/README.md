# Shared Directory

This directory contains **shared resources** that are used across multiple modules and features in the application.

## Purpose

The shared directory is designed for:

- **Reusable components** - UI components used across modules
- **Custom hooks** - React hooks shared between features
- **Utility functions** - Helper functions and utilities
- **Type definitions** - Shared TypeScript types
- **Third-party integrations** - Configurations for external libraries

## Architecture Principle

> [!IMPORTANT]
> Code in `/src/shared` should be **generic and reusable**. If code is specific to a single module, it belongs in that module's directory, not here.

## Structure

```
shared/
├── components/         # Reusable UI components
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries and helpers for shadcn
├── shadcn/             # shadcn/ui integration
├── types/              # Shared TypeScript types
└── utils/              # Utility functions
```

## When to Use Shared vs Module-Specific

### Use `/src/shared` when:

- Code is used by **2+ modules**
- Component/utility is **generic** and not tied to business logic
- Code provides **infrastructure** (API client, auth utilities, etc.)
- Types are used across multiple modules

### Use module directories when:

- Code is specific to **one feature**
- Component has **business logic** tied to that module
- Code is unlikely to be reused elsewhere

## Key Directories

### `components/`

Reusable UI components that can be used across any module. Examples: buttons, modals, form inputs, data tables.

### `hooks/`

Custom React hooks for common functionality. Examples: useTheme, useAuth, useDebounce, useLocalStorage.

### `utils/`

Utility functions and helpers. Includes the API client configuration and other pure functions.

### `shadcn/`

Integration with shadcn/ui component library. Contains UI primitives and the utility function for className merging.

### `types/`

Shared TypeScript type definitions used across modules.

### `lib/`

Additional utility libraries and helper modules.

## Best Practices

- **Keep it generic** - Shared code should not contain module-specific logic
- **Document well** - Shared code is used widely, so document thoroughly
- **Test thoroughly** - Shared code impacts multiple features
- **Version carefully** - Changes to shared code affect many modules
- **Use barrel exports** - Export from `index.ts` for clean imports

## Import Pattern

```tsx
// Good: Import from shared
// Avoid: Cross-module imports
import { LoginForm } from '@/modules/auth/components/login-form'
import { useTheme } from '@/shared/hooks/useTheme'
import { Button } from '@/shared/shadcn/components/ui/button'
import ax from '@/shared/utils/ax'

// ❌
```

## Related

- [`/src/core`](../core/README.md) - Core application structure
- [`/src/modules`](../modules/README.md) - Feature modules
