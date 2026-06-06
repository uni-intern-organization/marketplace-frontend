import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from './Button'

interface PaginationProps {
  page: number
  total: number
  pageSize: number
  onChange: (page: number) => void
}

export function Pagination({ page, total, pageSize, onChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((item) => Math.abs(item - page) <= 2 || item === 1 || item === totalPages)

  return (
    <nav className="editorial-pagination" aria-label="Пагинация">
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Предыдущая страница"><ArrowLeft size={15} /></Button>
      {pages.map((item, index) => (
        <span key={item} className="contents">
          {index > 0 && pages[index - 1] !== item - 1 && <span className="editorial-pagination-gap">…</span>}
          <button type="button" className={item === page ? 'active' : ''} aria-current={item === page ? 'page' : undefined} onClick={() => onChange(item)}>{item}</button>
        </span>
      ))}
      <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Следующая страница"><ArrowRight size={15} /></Button>
    </nav>
  )
}

export function paginateSlice<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}
