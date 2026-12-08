import Link from 'next/link'
import { PillMark } from '@/components/pill-mark'
import { categories } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 self-start">
            <PillMark className="size-9" />
            <span className="font-display text-xl leading-none font-extrabold tracking-tight">
              Pills<span className="text-accent">.ua</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-background/75">
            Ліки, вітаміни та медтехніка з доставкою по всій Україні.
          </p>
        </div>

        <nav aria-labelledby="footer-catalog">
          <h2 id="footer-catalog" className="font-display text-sm font-bold tracking-wide uppercase text-accent">
            Каталог
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li>
              <Link href="/catalog/all" className="text-background/85 hover:text-background hover:underline underline-offset-4">
                Усі товари
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/catalog/${category.slug}`}
                  className="text-background/85 hover:text-background hover:underline underline-offset-4"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-buyers">
          <h2 id="footer-buyers" className="font-display text-sm font-bold tracking-wide uppercase text-accent">
            Покупцям
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li>
              <Link href="/checkout" className="text-background/85 hover:text-background hover:underline underline-offset-4">
                Доставка та оплата
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="text-background/85 hover:text-background hover:underline underline-offset-4">
                Оформити замовлення
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold tracking-wide uppercase text-accent">Підтримка</h2>
          <p className="mt-4 text-sm leading-relaxed text-background/85">
            Консультація фармацевта щодня з 8:00 до 22:00 — у чаті на сайті та за телефоном.
          </p>
        </div>
      </div>

      <div className="border-t border-background/15">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-background/65 lg:px-8">
          Інформація на сайті має довідковий характер і не замінює консультацію лікаря. Препарати, що
          відпускаються лише за рецептом, видаються після перевірки рецепта. © {new Date().getFullYear()} Pills.
        </p>
      </div>
    </footer>
  )
}
