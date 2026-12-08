import Link from 'next/link'
import { PillMark } from '@/components/pill-mark'
import { footerMenu, siteConfig } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 self-start rounded-lg focus-visible:ring-3 focus-visible:ring-accent/40 focus-visible:outline-none">
            <PillMark className="size-9" />
            <span className="font-display text-xl leading-none font-extrabold tracking-tight">
              Pills<span className="text-accent">.ua</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-background/75">
            Ліки, вітаміни та медтехніка з доставкою по всій Україні.
          </p>
        </div>

        {footerMenu.map((group) => (
          <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
            <h2 id={`footer-${group.title}`} className="font-display text-sm font-bold tracking-wide text-accent uppercase">
              {group.title}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-sm text-background/85 underline-offset-4 hover:text-background hover:underline focus-visible:ring-3 focus-visible:ring-accent/40 focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-2 border-t border-background/15">
        <p className="mx-auto max-w-7xl px-4 pt-6 text-sm text-background/85">
          Консультація фармацевта: {siteConfig.workingHours.toLowerCase()}, телефон {siteConfig.phone}.
        </p>
        <p className="mx-auto max-w-7xl px-4 pb-6 text-xs leading-relaxed text-background/65 lg:px-8">
          Інформація на сайті має довідковий характер і не замінює консультацію лікаря. Препарати, що відпускаються лише
          за рецептом, видаються після перевірки рецепта. © {new Date().getFullYear()} Pills.
        </p>
      </div>
    </footer>
  )
}
