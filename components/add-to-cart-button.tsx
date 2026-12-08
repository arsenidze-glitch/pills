'use client'

import { Check, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { addCartLine } from '@/lib/cart'
import { compactPrimaryButton, primaryButton } from '@/lib/styles'
import { cn } from '@/lib/utils'

type AddToCartButtonProps = {
  productSlug: string
  variantId: string
  quantity?: number
  disabled?: boolean
  size?: 'compact' | 'large'
  className?: string
}

export function AddToCartButton({
  productSlug,
  variantId,
  quantity = 1,
  disabled = false,
  size = 'compact',
  className,
}: AddToCartButtonProps) {
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (!justAdded) return
    const timer = window.setTimeout(() => setJustAdded(false), 1600)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  function handleAdd() {
    addCartLine(productSlug, variantId, quantity)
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
      {justAdded ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <ShoppingBag className="size-4" aria-hidden="true" />
      )}
      {label}
    </button>
  )
}
