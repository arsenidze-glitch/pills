import { Star } from 'lucide-react'
import { Pagination } from '@/components/pagination'
import { Rating } from '@/components/rating'
import { ReviewForm } from '@/components/product/review-form'
import { formatReviewDate } from '@/lib/format'
import { getProductRating, getProductReviews, getRatingDistribution } from '@/lib/reviews'
import { cn } from '@/lib/utils'

const REVIEWS_PER_PAGE = 4

function StarRow({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={cn('size-3.5', index < value ? 'fill-accent text-accent' : 'text-border')} />
      ))}
    </span>
  )
}

type ProductReviewsProps = {
  productSlug: string
  productName: string
  page: number
}

export function ProductReviews({ productSlug, productName, page }: ProductReviewsProps) {
  const reviews = [...getProductReviews(productSlug)].sort((a, b) => b.date.localeCompare(a.date))
  const rating = getProductRating(productSlug)
  const distribution = getRatingDistribution(reviews)
  const pageCount = Math.max(1, Math.ceil(reviews.length / REVIEWS_PER_PAGE))
  const currentPage = Math.min(page, pageCount)
  const visibleReviews = reviews.slice((currentPage - 1) * REVIEWS_PER_PAGE, currentPage * REVIEWS_PER_PAGE)

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="grid scroll-mt-44 gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 id="reviews-title" className="font-display text-2xl font-bold text-foreground">
            Відгуки покупців
          </h2>
          {rating.count > 0 && (
            <p className="font-display text-5xl font-extrabold text-foreground tabular-nums">{rating.value.toFixed(1)}</p>
          )}
          <Rating value={rating.value} count={rating.count} />
        </div>

        <ul aria-label="Розподіл оцінок" className="flex flex-col gap-2">
          {distribution.map((row) => (
            <li key={row.star} className="flex items-center gap-3 text-sm">
              <span className="w-4 text-right tabular-nums text-muted-foreground">{row.star}</span>
              <span aria-hidden="true" className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${row.share}%` }} />
              </span>
              <span className="w-8 text-right tabular-nums text-muted-foreground">{row.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-w-0 flex-col gap-8">
        <ul className="flex flex-col gap-6">
          {visibleReviews.map((review) => (
            <li key={review.id} className="flex flex-col gap-3 border-b border-border pb-6 last:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary"
                  >
                    {review.author.charAt(0)}
                  </span>
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold text-foreground">{review.author}</p>
                    {review.verifiedPurchase && <p className="text-xs text-primary">Покупець перевірений</p>}
                  </div>
                </div>
                <time dateTime={review.date} className="text-xs text-muted-foreground">
                  {formatReviewDate(review.date)}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <StarRow value={review.rating} />
                <span className="sr-only">Оцінка {review.rating} з 5</span>
              </div>
              <h3 className="font-semibold text-foreground">{review.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{review.body}</p>
            </li>
          ))}
        </ul>

        <Pagination
          basePath={`/product/${productSlug}`}
          params={{}}
          page={currentPage}
          pageCount={pageCount}
          param="reviews"
          hash="#reviews"
        />

        <ReviewForm productName={productName} />
      </div>
    </section>
  )
}
