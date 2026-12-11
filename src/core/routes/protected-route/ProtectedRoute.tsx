/**
 * Route wrapper component that enforces authentication for protected
 * routes in the application
 */
import { Navigate, Outlet } from 'react-router'

export const ProtectedRoute = () => {
  // TODO: Replace with actual authentication logic
  const isAuthenticated = true

  if (!isAuthenticated) {
    return (
      // TODO: Replace with your own redirect route
      <Navigate
        to="/login"
        replace
      />
    )
  }

  return <Outlet />
}
