# ProtectedRoute Component

A **route wrapper** that enforces authentication for protected routes in the application.

## Purpose

This component:

- Checks if a user is authenticated before rendering child routes
- Redirects unauthenticated users to the login page
- Provides a centralized authentication check for route protection

## Files

- `ProtectedRoute.tsx` - Component implementation
- `index.ts` - Export file

## How It Works

```tsx
export const ProtectedRoute = () => {
  const isAuthenticated = true // TODO: Replace with actual auth logic

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }

  return <Outlet />
}
```

The component uses React Router's `<Outlet />` to render child routes when authenticated, or `<Navigate />` to redirect when not.

## Usage

Wrap protected routes in your router configuration:

```tsx
import { ProtectedRoute } from '@/core/routes/protected-route'

;<Route element={<ProtectedRoute />}>
  {/* All these routes require authentication */}
  <Route
    path="/dashboard"
    element={<Dashboard />}
  />
  <Route
    path="/profile"
    element={<Profile />}
  />
  <Route
    path="/settings"
    element={<Settings />}
  />
</Route>
```

## Customization Required

⚠️ **This is a template component** - You must customize it for your project:

1. **Replace authentication check**:

   ```tsx
   // Example with context
   const { isAuthenticated } = useAuth()

   // Example with state management
   const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
   ```

2. **Update redirect path** (if needed):

   ```tsx
   return (
     <Navigate
       to="/your-login-path"
       replace
     />
   )
   ```

3. **Add loading state** (optional):
   ```tsx
   if (isLoading) return <LoadingSpinner />
   ```
