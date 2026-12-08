import { defaultFilters, priceBuckets, type CatalogFilters } from '@/lib/catalog'
import { categories, type ProductForm } from '@/lib/products'

type CatalogFiltersProps = {
  value: CatalogFilters
  onChange: (next: CatalogFilters) => void
  availableForms: ProductForm[]
  showCategories: boolean
}

function toggleItem<T>(items: T[], item: T) {
  return items.includes(item) ? items.filter((current) => current !== item) : [...items, item]
}

function FilterGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 font-display text-sm font-bold">{legend}</legend>
      {children}
    </fieldset>
  )
}

function CheckboxRow({
  id,
  label,
  checked,
  onToggle,
}: {
  id: string
  label: string
  checked: boolean
  onToggle: () => void
}) {
  return (
    <label htmlFor={id} className="flex min-h-9 cursor-pointer items-center gap-3 text-sm">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="size-4 cursor-pointer accent-primary"
      />
      <span>{label}</span>
    </label>
  )
}

export function CatalogFilters({
  value,
  onChange,
  availableForms,
  showCategories,
}: CatalogFiltersProps) {
  const hasActiveFilters =
    value.categories.length > 0 ||
    value.forms.length > 0 ||
    value.priceBuckets.length > 0 ||
    value.inStockOnly

  return (
    <div className="flex flex-col gap-7">
      {showCategories && (
        <FilterGroup legend="Категорія">
          {categories.map((category) => (
            <CheckboxRow
              key={category.slug}
              id={`category-${category.slug}`}
              label={category.title}
              checked={value.categories.includes(category.slug)}
              onToggle={() =>
                onChange({ ...value, categories: toggleItem(value.categories, category.slug) })
              }
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup legend="Ціна">
        {priceBuckets.map((bucket) => (
          <CheckboxRow
            key={bucket.id}
            id={`price-${bucket.id}`}
            label={bucket.label}
            checked={value.priceBuckets.includes(bucket.id)}
            onToggle={() =>
              onChange({ ...value, priceBuckets: toggleItem(value.priceBuckets, bucket.id) })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup legend="Форма випуску">
        {availableForms.map((form) => (
          <CheckboxRow
            key={form}
            id={`form-${form}`}
            label={form}
            checked={value.forms.includes(form)}
            onToggle={() => onChange({ ...value, forms: toggleItem(value.forms, form) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup legend="Наявність">
        <CheckboxRow
          id="in-stock-only"
          label="Тільки в наявності"
          checked={value.inStockOnly}
          onToggle={() => onChange({ ...value, inStockOnly: !value.inStockOnly })}
        />
      </FilterGroup>

      <button
        type="button"
        onClick={() => onChange({ ...defaultFilters, query: value.query, sort: value.sort })}
        disabled={!hasActiveFilters}
        className="self-start rounded text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none disabled:pointer-events-none disabled:text-muted-foreground disabled:no-underline"
      >
        Скинути фільтри
      </button>
    </div>
  )
}
