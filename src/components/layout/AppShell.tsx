import type { ReactNode } from 'react'
import type { Role } from '../../types'
import { Sidebar, MobileTabBar, useSidebarCollapsed } from './Sidebar'
import { CabinetHeader } from './CabinetHeader'
import { Breadcrumbs } from './Breadcrumbs'
import { PageTransition } from './PageTransition'

interface AppShellProps {
  role: Role
  children: ReactNode
}

export function AppShell({ role, children }: AppShellProps) {
  const { collapsed, toggle } = useSidebarCollapsed()

  return (
    <div className="editorial-workspace flex min-h-[calc(100vh-var(--header-height))] bg-[var(--color-bg)]">
      <Sidebar role={role} collapsed={collapsed} />
      <div className="flex min-w-0 flex-1 flex-col pb-[var(--tab-bar-height)] md:pb-0">
        <CabinetHeader onToggleSidebar={toggle} />
        <div className="workspace-canvas flex-1 p-4 md:p-6">
          <Breadcrumbs />
          <PageTransition>{children}</PageTransition>
        </div>
      </div>
      <MobileTabBar role={role} />
    </div>
  )
}
