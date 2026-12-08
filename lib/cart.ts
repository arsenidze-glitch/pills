import useSWR, { mutate } from 'swr'
import { getProduct, getVariant, type Product, type Variant } from '@/lib/products'

export type CartLine = {
  productSlug: string
  variantId: string
  quantity: number
}

export type CartItem = {
  key: string
  quantity: number
  product: Product
  variant: Variant
  lineTotal: number
}

export const MAX_QUANTITY = 10
const CART_KEY = 'pills-cart'

export function getLineKey(line: Pick<CartLine, 'productSlug' | 'variantId'>) {
  return `${line.productSlug}:${line.variantId}`
}

export function clampQuantity(quantity: number) {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)))
}

export function useCartLines(): CartLine[] {
  const { data } = useSWR<CartLine[]>(CART_KEY, null, { fallbackData: [] })
  return data ?? []
}

function updateCartLines(update: (lines: CartLine[]) => CartLine[]) {
  return mutate<CartLine[]>(CART_KEY, (current = []) => update(current), {
    revalidate: false,
  })
}

export function addCartLine(productSlug: string, variantId: string, quantity = 1) {
  const key = getLineKey({ productSlug, variantId })
  return updateCartLines((lines) => {
    const exists = lines.some((line) => getLineKey(line) === key)
    if (!exists) {
      return [...lines, { productSlug, variantId, quantity: clampQuantity(quantity) }]
    }
    return lines.map((line) =>
      getLineKey(line) === key
        ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
        : line,
    )
  })
}

export function setCartLineQuantity(key: string, quantity: number) {
  return updateCartLines((lines) =>
    lines.map((line) =>
      getLineKey(line) === key ? { ...line, quantity: clampQuantity(quantity) } : line,
    ),
  )
}

export function removeCartLine(key: string) {
  return updateCartLines((lines) => lines.filter((line) => getLineKey(line) !== key))
}

export function clearCart() {
  return updateCartLines(() => [])
}

export function resolveCartItems(lines: CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.productSlug)
    const variant = product && getVariant(product, line.variantId)
    if (!product || !variant) return []

    return [
      {
        key: getLineKey(line),
        quantity: line.quantity,
        product,
        variant,
        lineTotal: variant.price * line.quantity,
      },
    ]
  })
}

export function getCartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0)
}
