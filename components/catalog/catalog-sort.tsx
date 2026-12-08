'use client'

import { useId } from 'react'
import { type SortId, sortOptions } from '@/lib/catalog'
import { compactPrimaryButton } from '@/lib/styles'

type CatalogSortProps = {
  basePath: string
  value: SortId
  hiddenFields: [string, string][]
}

export function CatalogSort({ basePath, value, hiddenFields }: CatalogSortProps) {
  const selectId = useId()

  return (
    <form
      action={basePath}
      method="get"
      className="flex items-center gap-3"
      onChange={(event) => event.currentTarget.requestSubmit()}
    >
      {hiddenFields.map(([name, fieldValue]) => (
        <input key={`${name}-${fieldValue}`} type="hidden" name={name} value={fieldValue} />
      ))}
      <label htmlFor={selectId} className="text-sm text-muted-foreground">
        Сортування
      </label>
      <select
        id={selectId}
        name="sort"
        defaultValue={value}
        className="h-10 rounded-full border border-border bg-card px-4 text-sm text-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit" className={compactPrimaryButton}>
          Застосувати
        </button>
      </noscript>
    </form>
  )
}
