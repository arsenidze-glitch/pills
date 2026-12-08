import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CatalogFilters } from '@/components/catalog/catalog-filters'
import { CatalogView } from '@/components/catalog/catalog-view'
import { JsonLd } from '@/components/json-ld'
import { categories, getCategoryBySlug } from '@/lib/categories'
import { hasActiveFilters, parseCatalogQuery, queryProducts } from '@/lib/catalog'
import { breadcrumbJsonLd, collectionJsonLd } from '@/lib/schema'
import type { SearchParams } from '@/lib/url'

type CatalogPageProps = {
  params: Promise<{ category: string }>
  searchParams: Promise<SearchParams>
}

const ALL_PRODUCTS = {
  title: 'Усі товари',
  description: 'Ліки, БАДи, медтехніка та товари для дітей в одному каталозі.',
}

function getCategoryMeta(category: string) {
  const found = getCategoryBySlug(category)
  return found ? { title: found.title, description: found.description } : ALL_PRODUCTS
}

export function generateStaticParams() {
  return [{ category: 'all' }, ...categories.map((category) => ({ category: category.slug }))]
}

export async function generateMetadata({ params, searchParams }: CatalogPageProps): Promise<Metadata> {
  const { category } = await params
  const query = parseCatalogQuery(category, await searchParams)
  const meta = getCategoryMeta(category)
  const basePath = `/catalog/${getCategoryBySlug(category)?.slug ?? 'all'}`

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: basePath },
    robots: hasActiveFilters(query) ? { index: false, follow: true } : undefined,
  }
}

export default async function CatalogPage({ params, searchParams }: CatalogPageProps) {
  const { category } = await params
  if (category !== 'all' && !getCategoryBySlug(category)) notFound()

  const rawParams = await searchParams
  const query = parseCatalogQuery(category, rawParams)
  const result = queryProducts(query)
  const meta = getCategoryMeta(category)
  const basePath = `/catalog/${query.category}`

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: meta.title }]} />

      <header className="mt-6 flex flex-col gap-3">
        <h1 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">{meta.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{meta.description}</p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
        <CatalogFilters basePath={basePath} query={query} total={result.total} />
        <CatalogView basePath={basePath} query={query} result={result} params={rawParams} />
      </div>

      <JsonLd
        data={collectionJsonLd({
          name: meta.title,
          description: meta.description,
          path: basePath,
          products: result.items,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Головна', path: '/' },
          { name: meta.title, path: basePath },
        ])}
      />
    </div>
  )
}
