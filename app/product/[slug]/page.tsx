import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductCard } from '@/components/product-card'
import { ProductDetails } from '@/components/product/product-details'
import { ProductPurchase } from '@/components/product/product-purchase'
import { ProductReviews } from '@/components/product/product-reviews'
import { Rating } from '@/components/rating'
import {
  getCategory,
  getProduct,
  getReviewsForProduct,
  getReviewStats,
  products,
} from '@/lib/products'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) return { title: 'Товар не знайдено' }

  return {
    title: product.name,
    description: product.summary,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  const category = getCategory(product.category)
  const stats = getReviewStats(product.slug)
  const reviews = [...getReviewsForProduct(product.slug)].sort((a, b) =>
    b.date.localeCompare(a.date),
  )
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3)

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: 'Головна', href: '/' },
          {
            label: category?.title ?? 'Каталог',
            href: category ? `/catalog/${category.slug}` : '/catalog/all',
          },
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-4xl bg-muted">
            <Image
              src={product.image}
              alt={`${product.name}, ${product.form.toLowerCase()}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                {product.brand}
              </span>
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-border px-3 py-1 text-xs font-semibold"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl leading-tight font-extrabold sm:text-4xl">
              {product.name}
            </h1>

            {stats && (
              <a
                href="#reviews"
                className="w-fit rounded-full underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                <Rating value={stats.average} count={stats.total} />
              </a>
            )}

            <p className="text-lg leading-relaxed text-muted-foreground">{product.summary}</p>
          </header>

          <ProductPurchase key={product.slug} product={product} />
        </div>
      </div>

      <ProductDetails product={product} />

      <div id="reviews" className="scroll-mt-44">
        <ProductReviews stats={stats} reviews={reviews} />
      </div>

      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading" className="flex flex-col gap-8">
          <h2 id="related-heading" className="font-display text-2xl font-bold sm:text-3xl">
            Схожі товари
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <li key={item.slug}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
