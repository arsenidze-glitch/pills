import { Minus, Plus, Trash2 } from 'lucide-react'
import { removeCartLine, setCartLineQuantity } from '@/lib/cart'
import { formatPrice } from '@/lib/format'
import { MAX_LINE_QUANTITY, type ResolvedLine } from '@/lib/order'

const iconButton =
  'flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none'

export function CartLineItem({ item }: { item: ResolvedLine }) {
  return (
    <li className="flex gap-4">
      <img src={item.image} alt="" className="size-16 shrink-0 rounded-xl bg-secondary object-contain p-1" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-sm leading-snug font-semibold text-foreground">{item.productName}</p>
        <p className="text-xs text-muted-foreground">{item.variantLabel}</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-full border border-border">
            <button
              type="button"
              onClick={() => setCartLineQuantity(item.key, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label={`Зменшити кількість: ${item.productName}`}
              className={iconButton}
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>
            <span aria-live="polite" className="min-w-8 text-center text-sm font-semibold tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => setCartLineQuantity(item.key, item.quantity + 1)}
              disabled={item.quantity >= MAX_LINE_QUANTITY}
              aria-label={`Збільшити кількість: ${item.productName}`}
              className={iconButton}
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tabular-nums text-foreground">{formatPrice(item.lineTotal)}</span>
            <button
              type="button"
              onClick={() => removeCartLine(item.key)}
              aria-label={`Видалити: ${item.productName}`}
              className={iconButton}
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}
