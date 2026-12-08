'use client'

import { SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { CatalogFilters } from '@/components/catalog/catalog-filters'
import { ProductCard } from '@/components/product-card'
import {
  applyCatalogFilters,
  defaultFilters,
  sortOptions,
  type CatalogFilters as CatalogFilterState,
  type SortOption,
} from '@/lib/catalog'
import { type Product, type ProductForm } from '@/lib/products'
import { secondaryButton, primaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

type CatalogViewProps = {
  products: Product[]
  initialQuery: string
  showCategories: boolean
}

export function CatalogView({ products, initialQuery, showCategories }: CatalogViewProps) {
  const [filters, setFilters] = useState<CatalogFilterState>({
    ...defaultFilters,
    query: initialQuery,
  })
  const [filtersOpen, setFiltersOpen] = useState(false)

  const visibleProducts = applyCatalogFilters(products, filters)
  const availableForms = Array.from(new Set(products.map((product) => product.form))) as ProductForm[]

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        aria-expanded={filtersOpen}
        aria-controls="catalog-filters"
        onClick={() => setFiltersOpen((open) => !open)}
        className={cn(secondaryButton, 'h-11 w-full lg:hidden')}
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        {filtersOpen ? 'Сховати фільтри' : 'Фільтри'}
      </button>

      <div className="grid gap-8 lg:grid-cols-[256px_1fr] lg:gap-12">
        <aside
          id="catalog-filters"
          aria-label="Фільтри товарів"
          className={cn(
            'rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-44 lg:block lg:self-start',
            filtersOpen ? 'block' : 'hidden',
          )}
        >
          <CatalogFilters
            value={filters}
            onChange={setFilters}
            availableForms={availableForms}
            showCategories={showCategories}
          />
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Знайдено товарів:{' '}
              <span className="font-semibold text-foreground tabular-nums">{visibleProducts.length}</span>
            </p>

            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="catalog-sort" className="text-muted-foreground">
                Сортування
              </label>
              <select
                id="catalog-sort"
                value={filters.sort}
                onChange={(event) =>
                  setFilters({ ...filters, sort: event.target.value as SortOption })
                }
                className="h-10 rounded-full border border-input bg-card px-4 text-sm font-medium focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filters.query && (
            <div>
              <button
                type="button"
                onClick={() => setFilters({ ...filters, query: '' })}
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground hover:bg-secondary/70 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                Пошук: «{filters.query}»
                <X className="size-3.5" aria-hidden="true" />
                <span className="sr-only">Прибрати пошук</span>
              </button>
            </div>
          )}

          {visibleProducts.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-4xl border border-dashed border-border px-6 py-16 text-center">
              <h2 className="font-display text-xl font-bold">Нічого не знайшлося</h2>
              <p className="max-w-md text-muted-foreground">
                Спробуйте змінити запит або прибрати частину фільтрів.
              </p>
              <button
                type="button"
                onClick={() => setFilters({ ...defaultFilters, sort: filters.sort })}
                className={primaryButton}
              >
                Скинути фільтри
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
