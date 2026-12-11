# Modules Directory

This directory contains **feature modules** that organize your application by business domain or functionality.

## Purpose

The modules directory implements a **feature-based architecture** where:

- Each module represents a distinct feature or domain area
- Modules are self-contained with their own components, pages, and logic
- Modules can be easily added, removed, or modified independently
- Code is organized by feature rather than by technical type

## Architecture Pattern

This boilerplate follows a **modular architecture** where each module contains:

```
module-name/
├── components/     # Module-specific components (optional)
├── pages/          # Module pages + Router.tsx
│   └── Router.tsx  # Auto-discovered route entry (required)
├── hooks/          # Module-specific hooks (optional)
├── services/       # API calls and business logic (optional)
├── types/          # TypeScript types (optional)
└── utils/          # Module utilities (optional)
```

## Current Example Modules

> [!NOTE]
> The modules below are **examples** to demonstrate the structure. Replace them with your own features.

### `auth/`

Example authentication module showing how to organize login/register pages.

### `dashboard/`

Example dashboard module demonstrating a more complex feature with multiple pages and components.

## Creating a New Module

To add a new feature module:

1. **Create the module folder**: `src/modules/your-feature/`
2. **Add pages**: Create a `pages/` directory with your page components
3. **Add supporting folders** if there is shared files/components/hooks/service within module:
   - `hooks/` - Shared custom hooks for THIS MODULE
   - `services/` - Shared API calls and data fetching for THIS MODULE
   - `types/` - Shared TypeScript interfaces and types for THIS MODULE
   - `utils/` - Shared Helper functions for THIS MODULE
   - `constants/` - Shared Configuration and constants for THIS MODULE
   - `components/` - Shared Configuration and constants for THIS MODULE

4. **Register routes**: Add `pages/Router.tsx` exporting `RouteObject[]` (auto-discovered). Use paths from `@/shared/constants/routes`.

## Module Organization Best Practices

### Keep Modules Independent

- Modules should not directly import from other modules
- Use shared utilities from `/src/shared` for cross-module code
- Communicate between modules through routing or state management

### Use Barrel Exports

Create `index.ts` files to simplify imports:

```tsx
// modules/auth/pages/index.ts
export { LoginPage } from './login-page'
export { RegisterPage } from './register-page'
```

### Keep Page Folders Organized

For complex pages, use sub-folders:

```
page-name/
├── PageName.tsx        # Main component
├── index.ts            # Export
├── constants/          # Page constants
├── hooks/              # Page-specific hooks
├── services/           # Page API calls
├── types/              # Page types
└── utils/              # Page utilities
```

## Related Directories

- [`/src/core`](../core/README.md) - Core application structure
- [`/src/shared`](../shared/README.md) - Shared utilities and components
