/**
 * Route wrapper component that check user role and permission before accessing the route
 * if user role is not allowed, it will redirect to default route
 */
import { Navigate } from 'react-router'

import type { RoleGuardProps } from './role-guard-props'

// TODO: Replace with actual role & permission logic
const ability = ['admin']

export const RoleGuard = ({ requiredPermission, children }: RoleGuardProps) => {
  // TODO: Replace with actual role & permission logic
  const can: boolean = ability.includes(requiredPermission.subject)

  // TODO: Replace with your redirect route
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
