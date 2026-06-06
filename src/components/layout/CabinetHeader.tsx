import { Menu } from 'lucide-react'
import { GlobalSearch } from './GlobalSearch'
import { useLocale } from '../../contexts/LocaleContext'

interface CabinetHeaderProps {
  onToggleSidebar: () => void
  showSearch?: boolean
}

export function CabinetHeader({ onToggleSidebar, showSearch = true }: CabinetHeaderProps) {
  const { t } = useLocale()
  return (
    <header
      className="workspace-header sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--color-border)] bg-white px-4"
      style={{ height: 'var(--header-height)' }}
    >
      <button
        type="button"
        onClick={onToggleSidebar}
        className="hidden rounded-[var(--radius-sm)] p-2 hover:bg-[var(--color-bg)] md:inline-flex"
        aria-label={t('common.menu')}
      >
        <Menu className="h-5 w-5" />
      </button>
      {showSearch && <GlobalSearch className="flex-1 max-w-xl" />}
    </header>
  )
}
