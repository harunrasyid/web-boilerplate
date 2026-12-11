# Routes Directory

This directory contains **routing utilities** (guards and helpers). The root router composition lives in [`../router/Router.tsx`](../router/Router.tsx).

## Purpose

- **Authentication guards** - Protect routes that require login
- **Authorization guards** - Control access based on user roles/permissions
- **Fail-closed route classification** - Module routes are protected unless they opt out

## Structure

```
routes/
├── split-module-routes.ts  # Fail-closed split helper
├── protected-route/        # Authentication guard
└── role-guard/             # Role-based access control

../router/
└── Router.tsx              # createBrowserRouter + module discovery
```

## Fail-closed module route classification

[`Router.tsx`](../router/Router.tsx) auto-discovers each module's `pages/Router.tsx` and splits top-level routes:

- **`handle: { public: true }`** — mounted **without** `ProtectedRoute` (e.g. login, register)
- **Missing handle or any other handle** — mounted **inside** `ProtectedRoute` (default deny)

Do **not** use opt-in `handle.protected`. A forgotten flag must not expose a page.

Example in a module `pages/Router.tsx`:

```tsx
import { ROUTES } from '@/shared/constants/routes'

{ path: ROUTES.auth.login, element: <LoginPage />, handle: { public: true } }
{ path: ROUTES.dashboard.path, element: <DashboardLayout />, children: [...] }
```

## Components

### `protected-route/`

Ensures users are authenticated before accessing protected routes. Redirects to login if not authenticated.

### `role-guard/`

Checks user permissions/roles before rendering children. Redirects when access is denied.

## Usage Pattern

```tsx
import { RoleGuard } from '@/core/routes/role-guard'
import { ROUTES } from '@/shared/constants/routes'

{
  path: ROUTES.dashboard.admin,
  element: (
    <RoleGuard requiredPermission={{ action: 'R', subject: 'admin' }}>
      <AdminPage />
    </RoleGuard>
  ),
}
```

## Best Practices

- Keep route guards **stateless** and **declarative**
- Use guards at the **route level**, not within components
- Ensure guards fail **securely** (deny by default)
- Add **`handle: { public: true }`** only for routes that must be reachable without login
- Prefer **`ROUTES`** over hard-coded path strings
