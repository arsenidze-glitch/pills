import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

type RatingProps = {
  value: number
  count?: number
  className?: string
}

export function Rating({ value, count, className }: RatingProps) {
  const filledStars = Math.round(value)

  return (
    <p className={cn('flex items-center gap-1.5 text-sm', className)}>
      <span className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'size-4',
              star <= filledStars ? 'fill-accent text-accent' : 'fill-transparent text-border',
            )}
          />
        ))}
      </span>
      <span className="sr-only">Рейтинг {value.toFixed(1)} з 5</span>
      <span className="font-semibold tabular-nums" aria-hidden="true">
        {value.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="text-muted-foreground tabular-nums">({count})</span>
      )}
    </p>
  )
}
