import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CheckoutView } from '@/components/checkout/checkout-view'

export const metadata: Metadata = {
  title: 'Оформлення замовлення',
  description: 'Кошик і оформлення замовлення в один крок.',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: 'Оформлення' }]} />

      <header className="mt-6 mb-10 flex flex-col gap-3">
        <h1 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">Оформлення замовлення</h1>
        <p className="text-lg text-muted-foreground">Контакти, доставка й оплата на одній сторінці.</p>
      </header>

      <CheckoutView />
    </div>
  )
}
