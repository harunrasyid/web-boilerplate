# Admin Page Constants

This directory contains **constant values and configuration** specific to the admin page.

## Purpose

Store page-specific constants that:

- Don't change at runtime
- Configure page behavior
- Define options, enums, or lookup values
- Provide default settings

## Common Use Cases

### Table Configurations

```tsx
export const TABLE_COLUMNS = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: false },
]
```

### Form Field Definitions

```tsx
export const FORM_FIELDS = {
  username: { label: 'Username', required: true },
  email: { label: 'Email', type: 'email', required: true },
}
```

### Enum Values

```tsx
export const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
} as const
```

### Default Settings

```tsx
export const DEFAULT_PAGE_SIZE = 10
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024 // 5MB
```

## File Organization

```
constants/
├── index.ts            # Barrel export
├── table-config.ts     # Table-related constants
├── form-config.ts      # Form-related constants
└── defaults.ts         # Default values
```

## Best Practices

- **Use UPPER_SNAKE_CASE** for constant names
- **Group related constants** in separate files
- **Export from index.ts** for clean imports
- **Use `as const`** for enum-like objects to get literal types
- **Document complex constants** with JSDoc comments

## Related

- Parent: [`/src/modules/dashboard/pages/admin-page`](../README.md)
