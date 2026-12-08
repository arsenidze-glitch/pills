import { ArrowRight, Stethoscope } from 'lucide-react'
import Link from 'next/link'
import { primaryButton, secondaryButton } from '@/lib/styles'
import { siteConfig } from '@/lib/site'

const trustPoints = ['Перевірені виробники', `Відправка до ${siteConfig.dispatchCutoff}`, 'Фармацевт на зв’язку']

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
      <div className="flex flex-col items-start gap-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
          <Stethoscope className="size-4" aria-hidden="true" />
          Консультація фармацевта: {siteConfig.workingHours.toLowerCase()}
        </p>
        <h1 id="hero-title" className="font-display text-4xl leading-[1.1] font-extrabold text-foreground sm:text-5xl lg:text-6xl">
          Здоров’я під рукою: <span className="text-primary">ліки, вітаміни і медтехніка</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Оригінальна продукція від перевірених виробників. Підберемо засіб під ваш запит, перевіримо склад і відправимо
          замовлення сьогодні.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/catalog/all" className={primaryButton}>
            Перейти до каталогу
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/info/delivery-payment" className={secondaryButton}>
            Доставка та оплата
          </Link>
        </div>
        <ul className="grid w-full grid-cols-1 gap-3 border-t border-border pt-6 text-sm font-medium text-foreground sm:grid-cols-3">
          {trustPoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary lg:aspect-[5/4]">
        <img
          src="/images/hero.png"
          alt="Таблетки та капсули на м’ятному фоні поруч із гілкою евкаліпта"
          className="size-full object-cover"
        />
      </div>
    </section>
  )
}
