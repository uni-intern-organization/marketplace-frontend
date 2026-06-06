import type { HTMLAttributes } from 'react'
import { Card as AntCard, Typography } from 'antd'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: 0,
  sm: 16,
  md: 24,
  lg: 32,
}

export function Card({ padding = 'md', className = '', children, ...props }: CardProps) {
  return (
    <AntCard
      className={`editorial-card ${className}`}
      styles={{ body: { padding: paddingMap[padding] } }}
      {...props}
    >
      {children}
    </AntCard>
  )
}

export function CardHeader({ className = '', children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={className}
      style={{ marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid #f0f0f0' }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ className = '', children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <Typography.Title level={4} className={`!mb-0 ${className}`} {...props}>
      {children}
    </Typography.Title>
  )
}
