import useSWR, { mutate } from 'swr'
import { MAX_LINE_QUANTITY } from '@/lib/order'

export type CartLine = {
  key: string
  productSlug: string
  variantId: string
  quantity: number
}

export type CartAddedDetail = {
  productName: string
  variantLabel: string
  image: string
  quantity: number
}

export const CART_ADDED_EVENT = 'pills:cart-added'

const CART_KEY = 'pills-cart'
const EMPTY_CART: CartLine[] = []

/**
 * The cart lives in memory and is shared through SWR, so the header, product pages and
 * checkout stay in sync. It resets on a full page reload until it is stored server-side.
 */
let cartLines: CartLine[] = EMPTY_CART

function readCart() {
  return cartLines
}

export function useCartLines(): CartLine[] {
  const { data } = useSWR<CartLine[]>(CART_KEY, readCart, {
    fallbackData: EMPTY_CART,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateIfStale: false,
  })
  return data ?? EMPTY_CART
}

function commit(nextLines: CartLine[]) {
  cartLines = nextLines
  void mutate(CART_KEY, nextLines, { revalidate: false })
}

export function makeLineKey(productSlug: string, variantId: string) {
  return `${productSlug}:${variantId}`
}

export function addCartLine(productSlug: string, variantId: string, quantity = 1) {
  const key = makeLineKey(productSlug, variantId)
  const existing = cartLines.find((line) => line.key === key)
  const nextQuantity = Math.min((existing?.quantity ?? 0) + quantity, MAX_LINE_QUANTITY)

  commit(
    existing
      ? cartLines.map((line) => (line.key === key ? { ...line, quantity: nextQuantity } : line))
      : [...cartLines, { key, productSlug, variantId, quantity: nextQuantity }],
  )
}

export function setCartLineQuantity(key: string, quantity: number) {
  const clamped = Math.min(Math.max(quantity, 1), MAX_LINE_QUANTITY)
  commit(cartLines.map((line) => (line.key === key ? { ...line, quantity: clamped } : line)))
}

export function removeCartLine(key: string) {
  commit(cartLines.filter((line) => line.key !== key))
}

export function clearCart() {
  commit(EMPTY_CART)
}

export function getCartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0)
}

export function announceCartAdded(detail: CartAddedDetail) {
  window.dispatchEvent(new CustomEvent<CartAddedDetail>(CART_ADDED_EVENT, { detail }))
}
