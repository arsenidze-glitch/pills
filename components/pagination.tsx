import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { buildSearchHref, type SearchParams } from '@/lib/url'
import { cn } from '@/lib/utils'

const linkBase =
  'inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-full border px-3 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none'
const linkIdle = 'border-border bg-card text-foreground hover:border-primary hover:text-primary'
const linkCurrent = 'border-primary bg-primary text-primary-foreground'

type PaginationProps = {
  basePath: string
  params: SearchParams
  page: number
  pageCount: number
  param?: string
  hash?: string
}

export function Pagination({ basePath, params, page, pageCount, param = 'page', hash = '' }: PaginationProps) {
  if (pageCount <= 1) return null

  const hrefFor = (target: number) =>
    `${buildSearchHref(basePath, params, { [param]: target === 1 ? undefined : String(target) })}${hash}`

  return (
    <nav aria-label="Сторінки" className="flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} rel="prev" className={cn(linkBase, linkIdle)}>
          <ChevronLeft className="size-4" aria-hidden="true" />
          Назад
        </Link>
      )}
      <ul className="flex items-center gap-1.5">
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => {
          const isCurrent = number === page
          return (
            <li key={number}>
              <Link
                href={hrefFor(number)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Сторінка ${number}`}
                className={cn(linkBase, isCurrent ? linkCurrent : linkIdle)}
              >
                {number}
              </Link>
            </li>
          )
        })}
      </ul>
      {page < pageCount && (
        <Link href={hrefFor(page + 1)} rel="next" className={cn(linkBase, linkIdle)}>
          Далі
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  )
}
