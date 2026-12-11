# Admin Page Utils

This directory contains **utility functions and helpers** specific to the admin page.

## Purpose

Utility functions for:

- Data formatting and transformation
- Validation logic
- Calculations and computations
- Pure helper functions

## Common Utility Patterns

### Data Formatting

```tsx
export const formatUserRole = (role: string): string => {
  return role.charAt(0).toUpperCase() + role.slice(1)
}

export const formatUserStatus = (status: UserStatus): string => {
  const statusMap = {
    active: 'Active',
    inactive: 'Inactive',
    pending: 'Pending Approval',
  }
  return statusMap[status] || status
}
```

### Validation

```tsx
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateUserForm = (data: UserFormData): ValidationErrors => {
  const errors: ValidationErrors = {}

  if (!data.name) errors.name = 'Name is required'
  if (!isValidEmail(data.email)) errors.email = 'Invalid email'

  return errors
}
```

### Data Transformation

```tsx
export const transformUserData = (apiUser: ApiUser): User => {
  return {
    id: apiUser.user_id,
    name: apiUser.full_name,
    email: apiUser.email_address,
    role: apiUser.user_role,
  }
}

export const groupUsersByRole = (users: User[]): Record<string, User[]> => {
  return users.reduce(
    (acc, user) => {
      const role = user.role
      if (!acc[role]) acc[role] = []
      acc[role].push(user)
      return acc
    },
    {} as Record<string, User[]>
  )
}
```

### Calculations

```tsx
export const calculateUserStats = (users: User[]) => {
  return {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    inactive: users.filter((u) => u.status === 'inactive').length,
  }
}
```

## File Organization

```
utils/
├── index.ts                # Barrel export
├── formatters.ts           # Formatting functions
├── validators.ts           # Validation functions
├── transformers.ts         # Data transformations
└── calculations.ts         # Computation functions
```

## Best Practices

- **Keep functions pure** - No side effects, same input = same output
- **Single responsibility** - One function, one purpose
- **Type everything** - Use TypeScript for parameters and returns
- **Test utilities** - Easy to unit test pure functions
- **Document complex logic** - Add JSDoc for non-obvious functions

## Utils vs Services

- **Utils** - Pure functions, no API calls, no side effects
- **Services** - API calls, business logic, can have side effects

```tsx
// Util (pure function)
export const formatDate = (date: Date) => date.toISOString()

// Service (has side effects)
export const saveUser = (user: User) => apiCall('/users', 'POST', user)
```

## Related

- Parent: [`/src/modules/dashboard/pages/admin-page`](../README.md)
- [`/src/shared/utils`](../../../../../shared/utils/README.md) - Shared utilities
