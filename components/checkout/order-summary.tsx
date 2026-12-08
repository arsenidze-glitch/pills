import { CartLineItem } from '@/components/checkout/cart-line-item'
import { formatPrice } from '@/lib/format'
import type { OrderTotals, ResolvedLine } from '@/lib/order'
import { primaryButton } from '@/lib/styles'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

function SummaryRow({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={cn('tabular-nums', accent ? 'font-semibold text-primary' : 'text-foreground')}>{value}</dd>
    </div>
  )
}

type OrderSummaryProps = {
  items: ResolvedLine[]
  totals: OrderTotals
  isPending: boolean
  message?: string
}

export function OrderSummary({ items, totals, isPending, message }: OrderSummaryProps) {
  return (
    <aside
      aria-labelledby="summary-title"
      className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-44"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="summary-title" className="font-display text-xl font-bold text-foreground">
          Ваше замовлення
        </h2>
        <span className="text-sm text-muted-foreground">
          {items.length > 0 ? `${items.length} поз.` : 'Порожньо'}
        </span>
      </div>

      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <CartLineItem key={item.key} item={item} />
        ))}
      </ul>

      <dl className="flex flex-col gap-3 border-t border-border pt-5 text-sm">
        <SummaryRow label="Товари" value={formatPrice(totals.subtotal)} />
        {totals.discount > 0 && <SummaryRow label="Промокод" value={`−${formatPrice(totals.discount)}`} accent />}
        <SummaryRow
          label="Доставка"
          value={totals.deliveryCost === 0 ? 'Безкоштовно' : formatPrice(totals.deliveryCost)}
        />
        {totals.codFee > 0 && <SummaryRow label="Комісія за накладений платіж" value={formatPrice(totals.codFee)} />}
        <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
          <dt className="font-semibold text-foreground">Разом</dt>
          <dd className="font-display text-2xl font-extrabold text-foreground tabular-nums">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      {message && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {message}
        </p>
      )}

      <button type="submit" disabled={isPending || items.length === 0} className={cn(primaryButton, 'w-full')}>
        {isPending ? 'Надсилаємо замовлення…' : 'Підтвердити замовлення'}
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Натискаючи кнопку, ви погоджуєтеся з умовами обробки замовлення. Доставка сьогодні, якщо замовите до{' '}
        {siteConfig.dispatchCutoff}.
      </p>
    </aside>
  )
}
