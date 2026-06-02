import type { ReactNode } from 'react'

export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="animate-[fadeIn_150ms_ease-in]">{children}</div>
}
