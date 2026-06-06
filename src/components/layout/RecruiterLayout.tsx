import { Outlet } from 'react-router-dom'

import { RoleLayout } from './RoleLayout'

export function RecruiterLayout() {
  return (
    <RoleLayout role="recruiter">
      <Outlet />
    </RoleLayout>
  )
}
