'use client'

import { X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CART_ADDED_EVENT, type CartAddedDetail } from '@/lib/cart'

const AUTO_HIDE_MS = 5000

export function CartToast() {
  const [detail, setDetail] = useState<CartAddedDetail | null>(null)

  useEffect(() => {
    function handleAdded(event: Event) {
      setDetail((event as CustomEvent<CartAddedDetail>).detail)
    }
    window.addEventListener(CART_ADDED_EVENT, handleAdded)
    return () => window.removeEventListener(CART_ADDED_EVENT, handleAdded)
  }, [])

  useEffect(() => {
    if (!detail) return
    const timer = window.setTimeout(() => setDetail(null), AUTO_HIDE_MS)
    return () => window.clearTimeout(timer)
  }, [detail])

  if (!detail) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      <img src={detail.image} alt="" className="size-14 shrink-0 rounded-xl bg-muted object-contain p-1" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-sm font-semibold text-foreground">Додано в кошик</p>
        <p className="truncate text-sm text-muted-foreground">
          {detail.productName}
          {detail.variantLabel ? `, ${detail.variantLabel}` : ''} × {detail.quantity}
        </p>
        <Link
          href="/checkout"
          className="mt-1 inline-flex w-fit text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
        >
          Перейти до оформлення
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setDetail(null)}
        aria-label="Закрити повідомлення"
        className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
