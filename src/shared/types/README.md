# Shared Types

This directory contains **TypeScript type definitions** that are shared across the application.

## Purpose

Shared types include:

- Common data models
- API response/request types
- Utility types
- Global type definitions

## File Organization

```
types/
├── api.ts              # API-related types
├── user.ts             # User model types
├── common.ts           # Common utility types
└── global.d.ts         # Global type declarations
```

## Common Type Patterns

### Data Models

```tsx
export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}

export type UserRole = 'admin' | 'editor' | 'viewer'
```

### API Types

```tsx
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}
```

### Utility Types

```tsx
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type Nullable<T> = T | null

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}
```

### Global Declarations

```tsx
// global.d.ts
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

export {}
```

## Best Practices

- **Use interfaces for objects** - More extensible
- **Use type aliases for unions** - Clearer for union types
- **Export everything** - Make types reusable
- **Group related types** - Keep related types in the same file
- **Document complex types** - Add JSDoc for clarity
- **Avoid `any`** - Use `unknown` or proper types

## Type Organization

```tsx
// Good: Organized and specific
export interface UserProfile {
  id: string
  name: string
}

export interface UserSettings {
  theme: 'light' | 'dark'
  notifications: boolean
}

// Avoid: Too generic
export interface Data {
  // Too vague
  value: any // Avoid any
}
```

## When to Create Shared Types

Create shared types when:

- ✅ Type is used in 2+ modules
- ✅ Type represents a core domain model
- ✅ Type is part of the API contract

Keep in module when:

- ❌ Type is only used in one module
- ❌ Type is implementation detail

## Usage Example

```tsx
import type { ApiResponse, User } from '@/shared/types'

export const fetchUser = async (id: string): Promise<ApiResponse<User>> => {
  const response = await apiCall<ApiResponse<User>>(`/users/${id}`)
  return response
}
```

## Related

- [`/src/shared`](../README.md) - Shared resources overview
- [`/src/modules/.../types`](../../modules/dashboard/pages/admin-page/types/README.md) - Module-specific types example
