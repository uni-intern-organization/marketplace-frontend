import type { ComponentType } from 'react'
import type { Role } from '../../types'
import { RoleLayout } from './RoleLayout'

export function withRoleLayout<P extends object>(role: Role, Component: ComponentType<P>) {
  function Wrapped(props: P) {
    return (
      <RoleLayout role={role}>
        <Component {...props} />
      </RoleLayout>
    )
  }
  Wrapped.displayName = `WithRoleLayout(${Component.displayName ?? Component.name ?? 'Component'})`
  return Wrapped
}
