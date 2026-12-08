import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Benefits } from '@/components/home/benefits'
import { CategoryTiles } from '@/components/home/category-tiles'
import { Hero } from '@/components/home/hero'
import { ProductCard } from '@/components/product-card'
import { primaryButton } from '@/lib/styles'
import { products } from '@/lib/products'

export default function HomePage() {
  const bestsellers = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4)

  return (
    <div className="flex flex-col gap-20 pb-20 lg:gap-28">
      <Hero />
      <CategoryTiles />

      <section aria-labelledby="bestsellers-heading" className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 id="bestsellers-heading" className="font-display text-2xl font-bold sm:text-3xl">
              Популярне цього тижня
            </h2>
            <p className="text-muted-foreground">Те, що найчастіше обирають наші покупці</p>
          </div>
          <Link
            href="/catalog/all"
            className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-primary hover:underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            Весь каталог
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {bestsellers.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <Benefits />

      <section aria-labelledby="cta-heading" className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-4xl bg-primary px-8 py-10 text-primary-foreground sm:flex-row sm:items-center lg:px-14 lg:py-14">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 id="cta-heading" className="font-display text-3xl font-extrabold sm:text-4xl">
              Оформіть замовлення в один крок
            </h2>
            <p className="text-primary-foreground/85">
              Контакти, доставка й оплата на одній сторінці. Замовлення з доставкою сьогодні.
            </p>
          </div>
          <Link
            href="/checkout"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-card px-6 font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-accent/60 focus-visible:outline-none"
          >
            До кошика
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
