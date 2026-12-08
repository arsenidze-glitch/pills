import {
  getDefaultVariant,
  isProductInStock,
  type CategorySlug,
  type Product,
  type ProductForm,
} from '@/lib/products'

export const sortOptions = [
  { value: 'popular', label: 'Спочатку популярні' },
  { value: 'price-asc', label: 'Спочатку дешевші' },
  { value: 'price-desc', label: 'Спочатку дорожчі' },
  { value: 'new', label: 'Новинки' },
] as const

export type SortOption = (typeof sortOptions)[number]['value']

export const priceBuckets = [
  { id: 'under-300', label: 'До 300 ₴', min: 0, max: 300 },
  { id: '300-599', label: '300–599 ₴', min: 300, max: 600 },
  { id: 'from-600', label: '600 ₴ і більше', min: 600, max: Number.POSITIVE_INFINITY },
] as const

export type PriceBucketId = (typeof priceBuckets)[number]['id']

export type CatalogFilters = {
  query: string
  categories: CategorySlug[]
  forms: ProductForm[]
  priceBuckets: PriceBucketId[]
  inStockOnly: boolean
  sort: SortOption
}

export const defaultFilters: CatalogFilters = {
  query: '',
  categories: [],
  forms: [],
  priceBuckets: [],
  inStockOnly: false,
  sort: 'popular',
}

export function getProductPrice(product: Product) {
  return getDefaultVariant(product).price
}

function matchesQuery(product: Product, query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return true

  return [product.name, product.brand, product.summary].some((text) =>
    text.toLowerCase().includes(normalized),
  )
}

function matchesPriceBucket(product: Product, selected: PriceBucketId[]) {
  if (selected.length === 0) return true

  const price = getProductPrice(product)
  return priceBuckets.some(
    (bucket) => selected.includes(bucket.id) && price >= bucket.min && price < bucket.max,
  )
}

function sortProducts(list: Product[], sort: SortOption) {
  const sorted = [...list]

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => getProductPrice(a) - getProductPrice(b))
    case 'price-desc':
      return sorted.sort((a, b) => getProductPrice(b) - getProductPrice(a))
    case 'new':
      return sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    case 'popular':
      return sorted.sort((a, b) => b.popularity - a.popularity)
  }
}

export function applyCatalogFilters(list: Product[], filters: CatalogFilters) {
  const matching = list.filter(
    (product) =>
      matchesQuery(product, filters.query) &&
      (filters.categories.length === 0 || filters.categories.includes(product.category)) &&
      (filters.forms.length === 0 || filters.forms.includes(product.form)) &&
      matchesPriceBucket(product, filters.priceBuckets) &&
      (!filters.inStockOnly || isProductInStock(product)),
  )

  return sortProducts(matching, filters.sort)
}
