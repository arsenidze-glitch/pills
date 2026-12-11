import { Star } from 'lucide-react'
import { pluralize } from '@/lib/format'
import { cn } from '@/lib/utils'

type RatingProps = {
  value: number
  count: number
  className?: string
}

export function Rating({ value, count, className }: RatingProps) {
  if (count === 0) {
    return <p className={cn('text-sm text-muted-foreground', className)}>Ще немає відгуків</p>
  }

  const filledStars = Math.round(value)

  return (
    <p className={cn('flex flex-wrap items-center gap-2 text-sm', className)}>
      <span className="sr-only">Рейтинг {value.toFixed(1)} з 5</span>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={cn('size-4', index < filledStars ? 'fill-accent text-accent' : 'text-border')}
          />
        ))}
      </span>
      <span aria-hidden="true" className="font-semibold tabular-nums">
        {value.toFixed(1)}
      </span>
      <span className="text-muted-foreground">
        ({count} {pluralize(count, ['відгук', 'відгуки', 'відгуків'])})
      </span>
    </p>
  )
}
