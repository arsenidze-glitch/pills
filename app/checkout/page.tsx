import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CheckoutView } from '@/components/checkout/checkout-view'

export const metadata: Metadata = {
  title: 'Кошик і оформлення',
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: 'Головна', href: '/' }, { label: 'Оформлення' }]} />

      <header className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-extrabold">Оформлення замовлення</h1>
        <p className="text-lg text-muted-foreground">Контакти, доставка й оплата — на одній сторінці.</p>
      </header>

      <CheckoutView />
    </div>
  )
}
