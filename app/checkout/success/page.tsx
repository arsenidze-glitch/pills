import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { primaryButton } from '@/lib/styles'

export const metadata: Metadata = {
  title: 'Замовлення прийнято',
  robots: { index: false, follow: false },
}

const ORDER_NUMBER_PATTERN = /^PL-[A-Z0-9]{8}$/

type SuccessPageProps = {
  searchParams: Promise<{ order?: string | string[] }>
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { order } = await searchParams
  const orderNumber = typeof order === 'string' && ORDER_NUMBER_PATTERN.test(order) ? order : null
  if (!orderNumber) redirect('/catalog/all')

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-20 text-center">
      <p className="font-display text-sm font-bold tracking-widest text-primary uppercase">Замовлення прийнято</p>
      <h1 className="font-display text-4xl font-extrabold text-foreground">Дякуємо за замовлення!</h1>
      <p className="text-muted-foreground">
        Номер замовлення: <span className="font-semibold text-foreground tabular-nums">{orderNumber}</span>
      </p>
      <p className="leading-relaxed text-muted-foreground">
        Ми відправимо підтвердження на вказаний номер телефону. Збережіть номер, щоб швидко знайти замовлення.
      </p>
      <Link href="/catalog/all" className={primaryButton}>
        Продовжити покупки
      </Link>
    </div>
  )
}
