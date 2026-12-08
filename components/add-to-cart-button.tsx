'use client'

import { Check, ShoppingBag } from 'lucide-react'
import { type MouseEvent, useEffect, useState } from 'react'
import { addCartLine, announceCartAdded } from '@/lib/cart'
import { flyToCart } from '@/lib/fly-to-cart'
import { compactPrimaryButton, primaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

type AddToCartButtonProps = {
  productSlug: string
  variantId: string
  productName: string
  variantLabel: string
  image: string
  quantity?: number
  disabled?: boolean
  size?: 'compact' | 'large'
  className?: string
}

const CONFIRMATION_MS = 1600

export function AddToCartButton({
  productSlug,
  variantId,
  productName,
  variantLabel,
  image,
  quantity = 1,
  disabled = false,
  size = 'compact',
  className,
}: AddToCartButtonProps) {
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (!justAdded) return
    const timer = window.setTimeout(() => setJustAdded(false), CONFIRMATION_MS)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  function handleAdd(event: MouseEvent<HTMLButtonElement>) {
    addCartLine(productSlug, variantId, quantity)
    const scope = event.currentTarget.closest<HTMLElement>('[data-product-card]') ?? document.body
    flyToCart(scope.querySelector<HTMLElement>('[data-product-media]'))
    announceCartAdded({ productName, variantLabel, image, quantity })
    setJustAdded(true)
  }

  const label = disabled ? 'Немає в наявності' : justAdded ? 'Додано' : 'В кошик'

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={disabled}
      className={cn(size === 'large' ? primaryButton : compactPrimaryButton, 'w-full sm:w-auto', className)}
    >
      {justAdded ? <Check className="size-4" aria-hidden="true" /> : <ShoppingBag className="size-4" aria-hidden="true" />}
      {label}
    </button>
  )
}
