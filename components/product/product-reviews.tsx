import { Rating } from '@/components/rating'
import { type getReviewStats, type Review } from '@/lib/products'

type ReviewStats = NonNullable<ReturnType<typeof getReviewStats>>

type ProductReviewsProps = {
  stats: ReviewStats | null
  reviews: Review[]
}

function formatReviewDate(date: string) {
  return new Date(date).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function ProductReviews({ stats, reviews }: ProductReviewsProps) {
  return (
    <section aria-labelledby="reviews-heading" className="flex flex-col gap-8">
      <h2 id="reviews-heading" className="font-display text-2xl font-bold sm:text-3xl">
        Відгуки покупців
      </h2>

      {stats ? (
        <div className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-12">
          <div className="flex flex-col gap-2">
            <p className="font-display text-5xl font-extrabold tabular-nums">{stats.average.toFixed(1)}</p>
            <Rating value={stats.average} />
            <p className="text-sm text-muted-foreground">на основі {stats.total} відгуків</p>
          </div>

          <ul className="flex flex-col gap-2.5" aria-label="Розподіл оцінок">
            {stats.distribution.map((row) => (
              <li
                key={row.stars}
                className="grid grid-cols-[4.5rem_1fr_2rem] items-center gap-3 text-sm"
              >
                <span className="text-muted-foreground">{row.stars} зірок</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-accent"
                    style={{ width: `${row.share * 100}%` }}
                  />
                </span>
                <span className="text-right tabular-nums">{row.count}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed border-border p-8 text-center text-muted-foreground">
          Ще немає відгуків про цей товар. Ваш відгук після покупки може стати першим.
        </p>
      )}

      {reviews.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review.id}>
              <article className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                <Rating value={review.rating} />
                <h3 className="font-display text-base font-bold">{review.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
                <footer className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-2 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{review.author}</span>
                  <time dateTime={review.date}>{formatReviewDate(review.date)}</time>
                  {review.verifiedPurchase && (
                    <span className="rounded-full bg-secondary px-2.5 py-1 font-semibold text-primary">
                      Перевірена покупка
                    </span>
                  )}
                </footer>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
