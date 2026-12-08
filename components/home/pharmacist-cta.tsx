import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { primaryButton } from '@/lib/styles'

export function PharmacistCta() {
  return (
    <section
      aria-labelledby="pharmacist-title"
      className="flex flex-col gap-6 rounded-3xl bg-foreground p-8 text-background sm:flex-row sm:items-center sm:justify-between sm:p-12"
    >
      <div className="flex max-w-xl flex-col gap-3">
        <h2 id="pharmacist-title" className="font-display text-2xl font-extrabold sm:text-3xl">
          Не знаєте, що обрати?
        </h2>
        <p className="leading-relaxed text-background/80">
          Зателефонуйте або напишіть нам. Фармацевт допоможе підібрати засіб з урахуванням ваших потреб. Телефон:{' '}
          {siteConfig.phone}.
        </p>
      </div>
      <Link href="/info/contacts" className={primaryButton}>
        Контакти
      </Link>
    </section>
  )
}
