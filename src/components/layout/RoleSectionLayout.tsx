import { Outlet } from 'react-router-dom'
import type { Role } from '../../types'
import { ProtectedRoute } from '../ProtectedRoute'
import { RoleLayout } from './RoleLayout'

export function RoleSectionLayout({ role }: { role: Role }) {
  return (
    <ProtectedRoute allowedRoles={[role]}>
      <RoleLayout role={role}>
        <Outlet />
      </RoleLayout>
    </ProtectedRoute>
  )
}
