import Link from 'next/link'
import { CatalogSort } from '@/components/catalog/catalog-sort'
import { Pagination } from '@/components/pagination'
import { ProductGrid } from '@/components/product-grid'
import { type CatalogQuery, type ProductsResult } from '@/lib/catalog'
import { pluralize } from '@/lib/format'
import type { SearchParams } from '@/lib/url'

type CatalogViewProps = {
  basePath: string
  query: CatalogQuery
  result: ProductsResult
  params: SearchParams
}

function toHiddenFields(params: SearchParams): [string, string][] {
  return Object.entries(params).flatMap(([name, value]) => {
    if (name === 'sort' || name === 'page') return []
    const values = Array.isArray(value) ? value : value === undefined ? [] : [value]
    return values.map((item): [string, string] => [name, item])
  })
}

export function CatalogView({ basePath, query, result, params }: CatalogViewProps) {
  return (
    <section aria-labelledby="catalog-results" className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <h2 id="catalog-results" className="text-sm text-muted-foreground">
          Знайдено:{' '}
          <span className="font-semibold text-foreground tabular-nums">{result.total}</span>{' '}
          {pluralize(result.total, ['товар', 'товари', 'товарів'])}
        </h2>
        <CatalogSort basePath={basePath} value={query.sort} hiddenFields={toHiddenFields(params)} />
      </div>

      {result.items.length > 0 ? (
        <>
          <ProductGrid products={result.items} />
          <Pagination basePath={basePath} params={params} page={result.page} pageCount={result.pageCount} />
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-foreground">Нічого не знайдено</p>
          <p className="max-w-md text-muted-foreground">
            Спробуйте змінити фільтри або пошуковий запит. Можна також переглянути всі товари категорії.
          </p>
          <Link
            href={basePath}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            Скинути фільтри
          </Link>
        </div>
      )}
    </section>
  )
}
