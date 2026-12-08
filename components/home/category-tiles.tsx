import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { categories } from '@/lib/products'

export function CategoryTiles() {
  return (
    <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <h2 id="categories-heading" className="font-display text-2xl font-bold sm:text-3xl">
          Оберіть категорію
        </h2>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/catalog/${category.slug}`}
              className="group flex h-full flex-col gap-6 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <category.icon className="size-6" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-lg font-bold">{category.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
