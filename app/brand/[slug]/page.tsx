import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductGrid } from '@/components/product-grid'
import { brands, getBrandBySlug } from '@/lib/brands'
import { getBrandProducts } from '@/lib/catalog'
import { pluralize } from '@/lib/format'

type BrandPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }))
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) return {}

  return {
    title: `${brand.name}: товари бренду`,
    description: brand.description,
    alternates: { canonical: `/brand/${brand.slug}` },
  }
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) notFound()

  const items = getBrandProducts(brand.slug)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: 'Бренди' }, { label: brand.name }]} />

      <header className="mt-6 flex flex-col gap-3">
        <h1 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">{brand.name}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{brand.description}</p>
        <p className="text-sm font-medium text-primary">
          {items.length} {pluralize(items.length, ['товар', 'товари', 'товарів'])}
        </p>
      </header>

      <div className="mt-10">
        <ProductGrid products={items} />
      </div>
    </div>
  )
}
