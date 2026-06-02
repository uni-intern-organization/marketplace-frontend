import type { HTMLAttributes } from 'react'
import { Tag } from 'antd'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const colorMap: Record<BadgeVariant, string> = {
  default: 'default',
  success: 'success',
  warning: 'warning',
  danger: 'error',
  info: 'processing',
}

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  return (
    <Tag color={colorMap[variant]} className={className} {...props}>
      {children}
    </Tag>
  )
}
