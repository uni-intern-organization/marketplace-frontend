import { Outlet } from 'react-router-dom'

import { RoleLayout } from './RoleLayout'

export function ModeratorLayout() {
  return (
    <RoleLayout role="moderator">
      <Outlet />
    </RoleLayout>
  )
}
