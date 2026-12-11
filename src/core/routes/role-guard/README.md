# RoleGuard Component

A **component wrapper** that checks user roles and permissions before rendering child components.

## Purpose

This component:

- Verifies user has required permissions before rendering content
- Redirects unauthorized users to a default route
- Provides fine-grained access control within your application

## Files

- `RoleGuard.tsx` - Component implementation
- `RoleGuard.test.tsx` - Component tests
- `role-guard-props.ts` - TypeScript types
- `index.ts` - Export file

## How It Works

```tsx
export const RoleGuard = ({ requiredPermission, children }: RoleGuardProps) => {
  const ability = ['admin'] // TODO: Replace with actual role logic
  const can = ability.includes(requiredPermission.subject)

  if (requiredPermission && !can) {
    return (
      <Navigate
        to="/"
        replace
      />
    )
  }

  return children
}
```

## Usage

Wrap components or routes that require specific permissions:

```tsx
import { RoleGuard } from '@/core/routes/role-guard'

// Protect a specific route
;<Route
  path="/admin"
  element={
    <RoleGuard requiredPermission={{ subject: 'admin' }}>
      <AdminPage />
    </RoleGuard>
  }
/>
```

## Customization Required

⚠️ **This is a template component** - You must customize it for your project:

1. **Implement permission checking**:

   ```tsx
   // Example with context
   const { hasPermission } = usePermissions()
   const can = hasPermission(requiredPermission)

   // Example with CASL or similar library
   const ability = useAbility()
   const can = ability.can(requiredPermission.action, requiredPermission.subject)
   ```

2. **Update redirect path**:

   ```tsx
   return (
     <Navigate
       to="/unauthorized"
       replace
     />
   )
   ```

3. **Customize permission structure**:
   Update `role-guard-props.ts` to match your permission system:
   ```tsx
   export interface Permission {
     action: 'create' | 'read' | 'update' | 'delete'
     subject: string
   }
   ```

## Permission Patterns

Common patterns for using RoleGuard:

```tsx
// Simple role check
<RoleGuard requiredPermission={{ subject: 'admin' }}>

// Action-based permission
<RoleGuard requiredPermission={{ action: 'delete', subject: 'posts' }}>

// Multiple guards (nested)
<RoleGuard requiredPermission={{ subject: 'admin' }}>
  <RoleGuard requiredPermission={{ action: 'manage', subject: 'users' }}>
    <UserManagement />
  </RoleGuard>
</RoleGuard>
```

## Related Components

- [`protected-route/`](../protected-route/README.md) - For authentication checks
