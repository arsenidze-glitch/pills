import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CatalogView } from '@/components/catalog/catalog-view'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { categories, getCategory, products } from '@/lib/products'

type CatalogPageProps = {
  params: Promise<{ category: string }>
  searchParams: Promise<{ q?: string | string[] }>
}

function resolveCatalog(slug: string) {
  if (slug === 'all') {
    return {
      title: 'Усі товари',
      description: 'Ліки, БАДи, медтехніка та товари для дітей в одному каталозі.',
      products,
      showCategories: true,
    }
  }

  const category = getCategory(slug)
  if (!category) return null

  return {
    title: category.title,
    description: category.description,
    products: products.filter((product) => product.category === category.slug),
    showCategories: false,
  }
}

export function generateStaticParams() {
  return [{ category: 'all' }, ...categories.map((category) => ({ category: category.slug }))]
}

export async function generateMetadata({ params }: CatalogPageProps): Promise<Metadata> {
  const { category } = await params
  const catalog = resolveCatalog(category)

  return { title: catalog?.title ?? 'Категорію не знайдено' }
}

export default async function CatalogPage({ params, searchParams }: CatalogPageProps) {
  const { category } = await params
  const { q } = await searchParams
  const catalog = resolveCatalog(category)

  if (!catalog) notFound()

  const initialQuery = Array.isArray(q) ? (q[0] ?? '') : (q ?? '')

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: catalog.title }]} />

      <header className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-extrabold">{catalog.title}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{catalog.description}</p>
      </header>

      <CatalogView
        key={`${category}-${initialQuery}`}
        products={catalog.products}
        initialQuery={initialQuery}
        showCategories={catalog.showCategories}
      />
    </div>
  )
}
