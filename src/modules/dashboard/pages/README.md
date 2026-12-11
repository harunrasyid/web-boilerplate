# Dashboard Pages

This directory contains the **page components** for the dashboard module.

## Purpose

> [!NOTE]
> These are **example pages** demonstrating different levels of page complexity and organization patterns.

## Current Pages

### `admin-page/`

Example of a **complex page** with multiple sub-folders (constants, hooks, services, types, utils). Demonstrates how to organize a feature-rich page.

### `summary-page/`

Example of a **simpler page** with fewer sub-folders (assets, constants). Shows a more straightforward page structure.

## Page Organization Patterns

### Simple Page Structure

For straightforward pages:

```
page-name/
├── PageName.tsx
└── index.ts
```

### Medium Complexity

Add folders as needed:

```
page-name/
├── PageName.tsx
├── index.ts
├── components/     # Page-specific components
└── constants/      # Page-specific constants
```

### Complex Page Structure

For feature-rich pages:

```
page-name/
├── PageName.tsx
├── index.ts
├── components/     # Page-specific components
├── constants/      # Configuration and constants
├── hooks/          # Custom hooks for this page
├── services/       # API calls and data fetching
├── types/          # TypeScript types
└── utils/          # Helper functions
```

## When to Add Sub-Folders

Add sub-folders when:

- **`components/`** - Page has 2+ reusable UI components
- **`constants/`** - Page has configuration, enums, or constant values
- **`hooks/`** - Page has custom hooks for state or side effects
- **`services/`** - Page makes API calls or has data fetching logic
- **`types/`** - Page has TypeScript interfaces or types
- **`utils/`** - Page has helper functions or utilities
- **`assets/`** - Page has images, icons, or other static files

## Best Practices

- **Start simple** - Don't create folders until you need them
- **Keep pages focused** - If a page is too complex, consider splitting it
- **Colocate related code** - Keep page-specific code in the page folder
- **Use shared code** - Move reusable code to `/src/shared` or module level
- **Export cleanly** - Use `index.ts` for cleaner imports

## Related

- [`/src/modules/dashboard`](../README.md) - Dashboard module overview
- [`/src/modules/auth/pages`](../../auth/pages/README.md) - Simpler page examples
