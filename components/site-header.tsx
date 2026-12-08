'use client'

import { Search, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type ReactNode, useId } from 'react'
import { CategoryIcon } from '@/components/category-icon'
import { PillMark } from '@/components/pill-mark'
import { categories } from '@/lib/categories'
import { getCartCount, useCartLines } from '@/lib/cart'
import { cn } from '@/lib/utils'

function SearchForm({ className }: { className?: string }) {
  const inputId = useId()

  return (
    <form action="/catalog/all" role="search" className={cn('relative w-full', className)}>
      <label htmlFor={inputId} className="sr-only">
        Пошук товарів
      </label>
      <input
        id={inputId}
        name="q"
        type="search"
        enterKeyHint="search"
        placeholder="Ліки, вітаміни, тонометри"
        className="h-11 w-full rounded-full border border-border bg-card pr-12 pl-5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Знайти"
        className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-primary focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
      >
        <Search className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}

function CategoryChip({ href, label, icon, active }: { href: string; label: string; icon?: ReactNode; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary hover:text-primary',
      )}
    >
      {icon}
      {label}
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const itemCount = getCartCount(useCartLines())

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <p className="bg-foreground px-4 py-2 text-center text-xs font-medium text-background">
        Безкоштовна доставка від 800 ₴ · Відправка сьогодні до 16:00
      </p>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          aria-label="Pills, головна сторінка"
        >
          <PillMark className="size-9" />
          <span className="font-display text-xl leading-none font-extrabold tracking-tight">
            Pills<span className="text-primary">.ua</span>
          </span>
        </Link>

        <SearchForm className="hidden max-w-xl flex-1 md:block" />

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/checkout"
            aria-label={`Кошик, товарів: ${itemCount}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <span data-cart-icon className="inline-flex">
              <ShoppingBag className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">Кошик</span>
            <span
              aria-hidden="true"
              className="flex min-w-6 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground tabular-nums"
            >
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchForm />
      </div>

      <nav aria-label="Категорії товарів" className="border-t border-border">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] lg:px-8 [&::-webkit-scrollbar]:hidden">
          <li>
            <CategoryChip href="/catalog/all" label="Усі товари" active={pathname === '/catalog/all'} />
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <CategoryChip
                href={`/catalog/${category.slug}`}
                label={category.title}
                icon={<CategoryIcon slug={category.slug} className="size-4" />}
                active={pathname === `/catalog/${category.slug}`}
              />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
