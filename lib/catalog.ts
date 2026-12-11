import { brands, getBrandBySlug } from '@/lib/brands'
import { categories, getCategoryBySlug } from '@/lib/categories'
import { products } from '@/lib/products'
import { getProductRating } from '@/lib/reviews'
import type { CategorySlug, Product, ProductForm, Variant } from '@/lib/types'
import { toList, type SearchParams } from '@/lib/url'

export const PAGE_SIZE = 6

export const productForms: ProductForm[] = ['Таблетки', 'Капсули', 'Краплі', 'Сироп', 'Спрей', 'Жувальні', 'Пристрій']

export const sortOptions = [
  { id: 'popular', label: 'Спочатку популярні' },
  { id: 'price-asc', label: 'Спочатку дешевші' },
  { id: 'price-desc', label: 'Спочатку дорожчі' },
  { id: 'rating', label: 'За рейтингом' },
  { id: 'new', label: 'Спочатку нові' },
] as const

export type SortId = (typeof sortOptions)[number]['id']

export const priceRanges = [
  { id: 'under-300', label: 'До 300 ₴', min: 0, max: 299 },
  { id: '300-599', label: '300–599 ₴', min: 300, max: 599 },
  { id: '600-plus', label: '600 ₴ і більше', min: 600, max: Number.POSITIVE_INFINITY },
] as const

export type PriceRangeId = (typeof priceRanges)[number]['id']

export type CatalogQuery = {
  category: CategorySlug | 'all'
  q: string
  sort: SortId
  prices: PriceRangeId[]
  forms: ProductForm[]
  brands: string[]
  inStock: boolean
  sale: boolean
  page: number
}

export type ProductsResult = {
  items: Product[]
  total: number
  page: number
  pageCount: number
}

function firstValue(value: string | string[] | undefined) {
  return toList(value)[0] ?? ''
}

function isProductForm(value: string): value is ProductForm {
  return productForms.some((form) => form === value)
}

export function parseCatalogQuery(category: string, params: SearchParams): CatalogQuery {
  const sort = sortOptions.find((option) => option.id === firstValue(params.sort))?.id ?? 'popular'
  const prices = toList(params.price).filter((id): id is PriceRangeId =>
    priceRanges.some((range) => range.id === id),
  )
  const forms = toList(params.form).filter(isProductForm)
  const brandSlugs = toList(params.brand).filter((slug) => brands.some((brand) => brand.slug === slug))
  const page = Number.parseInt(firstValue(params.page), 10)

  return {
    category: getCategoryBySlug(category)?.slug ?? 'all',
    q: firstValue(params.q).trim().slice(0, 80),
    sort,
    prices,
    forms,
    brands: brandSlugs,
    inStock: firstValue(params.stock) === '1',
    sale: firstValue(params.sale) === '1',
    page: Number.isFinite(page) && page > 0 ? page : 1,
  }
}

export function hasActiveFilters(query: CatalogQuery) {
  return Boolean(
    query.q ||
      query.prices.length ||
      query.forms.length ||
      query.brands.length ||
      query.inStock ||
      query.sale ||
      query.page > 1,
  )
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getStartingVariant(product: Product): Variant {
  return product.variants.reduce((cheapest, variant) => (variant.price < cheapest.price ? variant : cheapest))
}

export function getDefaultVariant(product: Product): Variant {
  return product.variants.find((variant) => variant.inStock) ?? product.variants[0]
}

export function isInStock(product: Product) {
  return product.variants.some((variant) => variant.inStock)
}

export function hasDiscount(product: Product) {
  return product.variants.some((variant) => variant.oldPrice !== undefined)
}

export function countProductsInCategory(slug: CategorySlug) {
  return products.filter((product) => product.category === slug).length
}

export function getBrandProducts(brandSlug: string) {
  return products.filter((product) => product.brandSlug === brandSlug)
}

function getMinPrice(product: Product) {
  return getStartingVariant(product).price
}

const comparators: Record<SortId, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  'price-asc': (a, b) => getMinPrice(a) - getMinPrice(b),
  'price-desc': (a, b) => getMinPrice(b) - getMinPrice(a),
  rating: (a, b) => getProductRating(b.slug).value - getProductRating(a.slug).value,
  new: (a, b) => b.addedAt.localeCompare(a.addedAt),
}

function matchesSearch(product: Product, query: string) {
  if (!query) return true
  const needle = query.toLowerCase()
  const brandName = getBrandBySlug(product.brandSlug)?.name ?? ''
  return [product.name, product.summary, brandName].some((text) => text.toLowerCase().includes(needle))
}

function matchesPriceRanges(product: Product, rangeIds: PriceRangeId[]) {
  if (rangeIds.length === 0) return true
  const price = getMinPrice(product)
  return rangeIds.some((id) => {
    const range = priceRanges.find((candidate) => candidate.id === id)
    return range !== undefined && price >= range.min && price <= range.max
  })
}

export function queryProducts(query: CatalogQuery): ProductsResult {
  const filtered = products.filter(
    (product) =>
      (query.category === 'all' || product.category === query.category) &&
      matchesSearch(product, query.q) &&
      matchesPriceRanges(product, query.prices) &&
      (query.forms.length === 0 || query.forms.includes(product.form)) &&
      (query.brands.length === 0 || query.brands.includes(product.brandSlug)) &&
      (!query.inStock || isInStock(product)) &&
      (!query.sale || hasDiscount(product)),
  )

  const sorted = [...filtered].sort(comparators[query.sort])
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const page = Math.min(query.page, pageCount)

  return {
    items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
  }
}

export function getHitProducts(limit: number) {
  return [...products].sort(comparators.popular).slice(0, limit)
}

export function getSaleProducts(limit: number) {
  return products
    .filter(hasDiscount)
    .sort(comparators.popular)
    .slice(0, limit)
}

export function getRelatedProducts(product: Product, limit = 4) {
  const others = products.filter((candidate) => candidate.slug !== product.slug)
  const sameCategory = others.filter((candidate) => candidate.category === product.category)
  const rest = others.filter((candidate) => candidate.category !== product.category)
  return [...sameCategory, ...rest].slice(0, limit)
}

export { brands, categories }
