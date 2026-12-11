import { SlidersHorizontal } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { brands } from '@/lib/brands'
import { type CatalogQuery, hasActiveFilters, priceRanges, productForms } from '@/lib/catalog'
import { primaryButton } from '@/lib/styles'

const TOGGLE_ID = 'catalog-filters-toggle'
const checkboxClass = 'size-4 shrink-0 accent-primary'

type CatalogFiltersProps = {
  basePath: string
  query: CatalogQuery
  total: number
}

function FilterGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-sm font-semibold text-foreground">{legend}</legend>
      {children}
    </fieldset>
  )
}

function CheckboxOption({
  name,
  value,
  label,
  defaultChecked,
}: {
  name: string
  value: string
  label: string
  defaultChecked: boolean
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground">
      <input type="checkbox" name={name} value={value} defaultChecked={defaultChecked} className={checkboxClass} />
      {label}
    </label>
  )
}

/**
 * Filters submit as a plain GET form so they work without JavaScript and every
 * filtered view has a shareable URL. On small screens a CSS checkbox toggles the panel.
 */
export function CatalogFilters({ basePath, query, total }: CatalogFiltersProps) {
  return (
    <div className="rounded-3xl border border-border bg-card lg:sticky lg:top-44 lg:self-start">
      <input id={TOGGLE_ID} type="checkbox" className="peer sr-only" />
      <label
        htmlFor={TOGGLE_ID}
        className="flex cursor-pointer items-center justify-between gap-3 rounded-3xl px-5 py-4 font-semibold text-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40 lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Фільтри
        </span>
        <span className="text-sm font-normal text-muted-foreground">Знайдено: {total}</span>
      </label>

      <form
        action={basePath}
        method="get"
        className="hidden flex-col gap-6 border-t border-border p-5 peer-checked:flex lg:flex lg:border-t-0"
      >
        {query.q && <input type="hidden" name="q" value={query.q} />}
        {query.sort !== 'popular' && <input type="hidden" name="sort" value={query.sort} />}

        <FilterGroup legend="Ціна">
          {priceRanges.map((range) => (
            <CheckboxOption
              key={range.id}
              name="price"
              value={range.id}
              label={range.label}
              defaultChecked={query.prices.includes(range.id)}
            />
          ))}
        </FilterGroup>

        <FilterGroup legend="Форма випуску">
          {productForms.map((form) => (
            <CheckboxOption
              key={form}
              name="form"
              value={form}
              label={form}
              defaultChecked={query.forms.includes(form)}
            />
          ))}
        </FilterGroup>

        <FilterGroup legend="Бренд">
          {brands.map((brand) => (
            <CheckboxOption
              key={brand.slug}
              name="brand"
              value={brand.slug}
              label={brand.name}
              defaultChecked={query.brands.includes(brand.slug)}
            />
          ))}
        </FilterGroup>

        <FilterGroup legend="Наявність">
          <CheckboxOption name="stock" value="1" label="Тільки в наявності" defaultChecked={query.inStock} />
          <CheckboxOption name="sale" value="1" label="Зі знижкою" defaultChecked={query.sale} />
        </FilterGroup>

        <div className="flex flex-col gap-3">
          <button type="submit" className={`${primaryButton} w-full`}>
            Показати товари
          </button>
          {hasActiveFilters(query) && (
            <Link
              href={basePath}
              className="rounded-sm text-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              Скинути фільтри
            </Link>
          )}
        </div>
      </form>
    </div>
  )
}
