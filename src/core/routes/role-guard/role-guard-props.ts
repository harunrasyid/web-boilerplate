import type { ReactNode } from 'react'

import type { Permission } from '@/shared/types/permission'

export interface RoleGuardProps {
  requiredPermission: Permission
  children: ReactNode
}
