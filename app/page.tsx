import type { Metadata } from 'next'
import Link from 'next/link'
import { Benefits } from '@/components/home/benefits'
import { BrandStrip } from '@/components/home/brand-strip'
import { CategoryTiles } from '@/components/home/category-tiles'
import { Hero } from '@/components/home/hero'
import { PharmacistCta } from '@/components/home/pharmacist-cta'
import { JsonLd } from '@/components/json-ld'
import { ProductGrid } from '@/components/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { getHitProducts, getSaleProducts } from '@/lib/catalog'
import { organizationJsonLd, websiteJsonLd } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Ліки, вітаміни та медтехніка з доставкою по Україні',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const hits = getHitProducts(4)
  const sale = getSaleProducts(4)

  return (
    <>
      <Hero />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-4 pb-20 lg:px-8">
        <section aria-labelledby="categories-title" className="flex flex-col gap-8">
          <SectionHeading id="categories-title" title="Категорії" description="Оберіть розділ або перегляньте весь каталог." />
          <CategoryTiles />
        </section>

        <section aria-labelledby="hits-title" className="flex flex-col gap-8">
          <SectionHeading
            id="hits-title"
            title="Хіти продажів"
            description="Товари, які найчастіше замовляють наші клієнти."
            action={
              <Link
                href="/catalog/all"
                className="rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                Усі товари
              </Link>
            }
          />
          <ProductGrid products={hits} className="lg:grid-cols-4" />
        </section>

        {sale.length > 0 && (
          <section aria-labelledby="sale-title" className="flex flex-col gap-8">
            <SectionHeading
              id="sale-title"
              title="Знижки цього тижня"
              action={
                <Link
                  href="/catalog/all?sale=1"
                  className="rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  Усі знижки
                </Link>
              }
            />
            <ProductGrid products={sale} className="lg:grid-cols-4" />
          </section>
        )}

        <section aria-labelledby="brands-title" className="flex flex-col gap-8">
          <SectionHeading id="brands-title" title="Бренди" description="Перевірені виробники, з якими ми працюємо." />
          <BrandStrip />
        </section>

        <Benefits />
        <PharmacistCta />
      </div>

      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
    </>
  )
}
