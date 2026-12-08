import { ArrowRight, Stethoscope } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { primaryButton, secondaryButton } from '@/lib/styles'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-semibold text-primary">
          <Stethoscope className="size-4" aria-hidden="true" />
          Консультація фармацевта щодня · 8:00–22:00
        </p>
        <h1 className="font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
          Здоров’я під рукою: <span className="text-primary">ліки, вітаміни</span> і медтехніка
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Оригінальна продукція від перевірених виробників. Підберемо засіб під ваш запит, перевіримо склад
          і відправимо замовлення сьогодні.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/catalog/all" className={primaryButton}>
            Перейти до каталогу
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
          <Link href="/catalog/liky" className={secondaryButton}>
            Ліки без рецепта
          </Link>
        </div>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-4xl bg-muted sm:aspect-[16/10] lg:aspect-[5/5]">
        <Image
          src="/images/hero.png"
          alt="Білі та бірюзові капсули й таблетки поруч зі склянкою води на м’ятному фоні"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
