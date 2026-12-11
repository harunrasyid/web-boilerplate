# Dashboard Components

This directory contains **components specific to the dashboard module**.

## Purpose

> [!NOTE]
> These are **example components** demonstrating module-specific component organization.

Module-specific components are:

- Used only within this module
- Not shared across other modules
- Can include layouts, UI elements, or feature-specific widgets

## Current Components

### `dashboard-layout/`

An example layout component specific to the dashboard module, showing how to create nested layouts.

## Component Organization Pattern

For module-specific components:

```
components/
├── component-name/
│   ├── ComponentName.tsx
│   ├── ComponentName.test.tsx
│   └── index.ts
```

## When to Use Module Components vs Shared Components

### Use Module Components When:

- The component is only used within this module
- The component has module-specific business logic
- The component is tightly coupled to this feature

### Use Shared Components When:

- The component is used across multiple modules
- The component is generic and reusable
- The component has no module-specific logic

## Example: Dashboard-Specific Components

```
components/
├── dashboard-layout/       # Layout for dashboard pages
├── stats-card/             # Dashboard statistics card
├── activity-feed/          # Recent activity widget
└── quick-actions/          # Dashboard action buttons
```

## Best Practices

- **Only put component that used in multiple page** - Always put component in page folder, until its used in multiple pages
- **Keep components focused** - One responsibility per component
- **Use composition** - Build complex UIs from simple components
- **Test components** - Add `.test.tsx` files for component tests
- **Export cleanly** - Use `index.ts` barrel exports

## Related

- [`/src/shared/components`](../../../shared/components/README.md) - Shared components
- [`/src/modules/dashboard`](../README.md) - Dashboard module overview
