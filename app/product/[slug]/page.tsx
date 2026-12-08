import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { ProductGrid } from '@/components/product-grid'
import { ProductDetails } from '@/components/product/product-details'
import { ProductGallery } from '@/components/product/product-gallery'
import { ProductPurchase } from '@/components/product/product-purchase'
import { ProductReviews } from '@/components/product/product-reviews'
import { SectionHeading } from '@/components/section-heading'
import { getBrandBySlug } from '@/lib/brands'
import { getCategoryBySlug } from '@/lib/categories'
import { getProductBySlug, getRelatedProducts } from '@/lib/catalog'
import { getProductRating } from '@/lib/reviews'
import { breadcrumbJsonLd, productJsonLd } from '@/lib/schema'
import { products } from '@/lib/products'

type ProductPageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ reviews?: string | string[] }>
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      type: 'website',
      title: product.name,
      description: product.summary,
      images: [product.images[0]],
    },
  }
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const { reviews } = await searchParams
  const reviewsPage = Number.parseInt(typeof reviews === 'string' ? reviews : '1', 10) || 1
  const brand = getBrandBySlug(product.brandSlug)
  const category = getCategoryBySlug(product.category)
  const rating = getProductRating(product.slug)
  const related = getRelatedProducts(product)
  const categoryHref = category ? `/catalog/${category.slug}` : '/catalog/all'

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: 'Головна', href: '/' },
          { label: category?.title ?? 'Каталог', href: categoryHref },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
        <ProductGallery images={product.images} alt={product.name} />
        <ProductPurchase product={product} brandName={brand?.name} rating={rating} />
      </div>

      <div className="mt-16 flex flex-col gap-16">
        <ProductDetails product={product} />
        <ProductReviews productSlug={product.slug} productName={product.name} page={reviewsPage} />

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="flex flex-col gap-8">
            <SectionHeading id="related-title" title="Схожі товари" />
            <ProductGrid products={related} className="lg:grid-cols-4" />
          </section>
        )}
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Головна', path: '/' },
          { name: category?.title ?? 'Каталог', path: categoryHref },
          { name: product.name, path: `/product/${product.slug}` },
        ])}
      />
      <JsonLd data={productJsonLd(product, rating)} />
    </div>
  )
}
