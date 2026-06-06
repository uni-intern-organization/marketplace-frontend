import type { ButtonHTMLAttributes } from 'react'
import { Button as AntButton } from 'antd'
import type { ButtonProps as AntButtonProps } from 'antd'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'color'> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
}

function getAntVariant(variant: ButtonVariant): AntButtonProps {
  switch (variant) {
    case 'primary':
      return { type: 'primary' }
    case 'secondary':
      return { type: 'default' }
    case 'outline':
      return { type: 'default', variant: 'outlined', color: 'primary' }
    case 'ghost':
      return { type: 'text' }
    case 'danger':
      return { type: 'primary', danger: true }
    default:
      return { type: 'primary' }
  }
}

const sizeMap: Record<ButtonSize, AntButtonProps['size']> = {
  sm: 'small',
  md: 'middle',
  lg: 'large',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <AntButton
      {...props}
      {...getAntVariant(variant)}
      size={sizeMap[size]}
      loading={loading}
      disabled={disabled}
      className={`editorial-button ${className}`}
      htmlType={type}
      aria-busy={loading || undefined}
    >
      {children}
    </AntButton>
  )
}
