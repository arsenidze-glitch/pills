import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

type PriceProps = {
  price: number
  oldPrice?: number
  className?: string
}

export function Price({ price, oldPrice, className }: PriceProps) {
  return (
    <p className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
      <span className="font-display text-xl font-extrabold tabular-nums text-foreground">{formatPrice(price)}</span>
      {oldPrice !== undefined && (
        <span className="text-sm text-muted-foreground tabular-nums line-through">
          <span className="sr-only">Було: </span>
          {formatPrice(oldPrice)}
        </span>
      )}
    </p>
  )
}
