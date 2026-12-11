# Admin Page Types

This directory contains **TypeScript type definitions** specific to the admin page.

## Purpose

Define types for:

- Component props
- API request/response shapes
- State structures
- Domain models specific to this page

## Common Type Patterns

### Component Props

```tsx
export interface AdminTableProps {
  data: User[]
  onEdit: (user: User) => void
  onDelete: (id: string) => void
  loading?: boolean
}
```

### API Types

```tsx
export interface AdminUser {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
}

export interface AdminUserResponse {
  users: AdminUser[]
  total: number
  page: number
}
```

### State Types

```tsx
export interface AdminFilters {
  role: UserRole | 'all'
  status: UserStatus | 'all'
  search: string
}

export interface AdminState {
  users: AdminUser[]
  filters: AdminFilters
  selectedUser: AdminUser | null
}
```

### Enums and Unions

```tsx
export type UserRole = 'admin' | 'editor' | 'viewer'
export type UserStatus = 'active' | 'inactive' | 'pending'

export enum AdminAction {
  EDIT = 'edit',
  DELETE = 'delete',
  ACTIVATE = 'activate',
}
```

## File Organization

```
types/
├── index.ts            # Barrel export
├── props.ts            # Component prop types
├── api.ts              # API-related types
├── state.ts            # State types
└── domain.ts           # Domain models
```

## Best Practices

- **Use interfaces for objects** - More extensible than types
- **Use type aliases for unions** - Clearer for union types
- **Export everything** - Make types reusable
- **Prefix interfaces** - Consider prefixing with feature name for clarity
- **Document complex types** - Add JSDoc for non-obvious types

## Type Organization

```tsx
// Good: Organized by purpose
export interface AdminUserProps {}
export interface AdminTableProps {}

// Avoid: Generic names
export interface Props {} // Too generic
export interface Data {} // Too vague
```

## Related

- Parent: [`/src/modules/dashboard/pages/admin-page`](../README.md)
- [`/src/shared/types`](../../../../../shared/types/README.md) - Shared types
