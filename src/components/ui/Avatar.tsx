interface AvatarProps {
  src?: string | null
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = { sm: 24, md: 40, lg: 80, xl: 120 }

function initials(name?: string) {
  if (!name) return '?'
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

export function Avatar({ src, name, size = 'md', className = '' }: AvatarProps) {
  const px = sizes[size]
  if (src) {
    return (
      <img
        src={src}
        alt={name ?? ''}
        width={px}
        height={px}
        className={`rounded-full object-cover ${className}`}
        style={{ width: px, height: px }}
      />
    )
  }
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-[var(--color-primary-light)] font-semibold text-[var(--color-primary)] ${className}`}
      style={{ width: px, height: px, fontSize: px * 0.35 }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  )
}
