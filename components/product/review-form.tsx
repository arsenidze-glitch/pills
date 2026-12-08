'use client'

import { type FormEvent, useState } from 'react'
import { primaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

const MIN_BODY_LENGTH = 10

export function ReviewForm({ productName }: { productName: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = String(new FormData(event.currentTarget).get('body') ?? '').trim()
    if (body.length < MIN_BODY_LENGTH) {
      setError(`Напишіть хоча б ${MIN_BODY_LENGTH} символів.`)
      return
    }
    // Reviews are not stored yet, so the submission is only validated and acknowledged here.
    setError(null)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p role="status" className="rounded-2xl bg-secondary px-5 py-4 text-sm font-medium text-primary">
        Дякуємо за відгук про {productName}!
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="review-form-title"
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6"
    >
      <h3 id="review-form-title" className="font-display text-lg font-bold text-foreground">
        Залишити відгук
      </h3>

      <div className="flex flex-col gap-2">
        <label htmlFor="review-author" className="text-sm font-semibold text-foreground">
          Ваше ім’я
        </label>
        <input
          id="review-author"
          name="author"
          type="text"
          autoComplete="given-name"
          maxLength={40}
          className="h-11 rounded-xl border border-border bg-background px-4 text-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="review-body" className="text-sm font-semibold text-foreground">
          Відгук
        </label>
        <textarea
          id="review-body"
          name="body"
          rows={4}
          maxLength={600}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'review-body-error' : undefined}
          className={cn(
            'rounded-xl border bg-background px-4 py-3 text-foreground focus:ring-3 focus:outline-none',
            error ? 'border-destructive focus:ring-destructive/25' : 'border-border focus:border-primary focus:ring-ring/25',
          )}
        />
        {error && (
          <p id="review-body-error" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>

      <button type="submit" className={cn(primaryButton, 'self-start')}>
        Надіслати відгук
      </button>
    </form>
  )
}
