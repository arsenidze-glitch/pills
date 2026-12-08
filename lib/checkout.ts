export type DeliveryId = 'np-branch' | 'np-courier' | 'ukrposhta' | 'pickup'
export type PaymentId = 'card' | 'cod'

export type DeliveryOption = {
  id: DeliveryId
  label: string
  description: string
  price: number
  freeFrom?: number
  needsAddress: boolean
}

export type PaymentOption = {
  id: PaymentId
  label: string
  description: string
  fee: number
}

export const FREE_DELIVERY_FROM = 800

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'np-branch',
    label: 'Нова пошта, відділення',
    description: 'Відправка сьогодні, отримання за 1–2 дні',
    price: 70,
    freeFrom: FREE_DELIVERY_FROM,
    needsAddress: true,
  },
  {
    id: 'np-courier',
    label: 'Нова пошта, кур’єр',
    description: 'Доставка до дверей, 1–2 дні',
    price: 120,
    freeFrom: FREE_DELIVERY_FROM,
    needsAddress: true,
  },
  {
    id: 'ukrposhta',
    label: 'Укрпошта',
    description: 'Доставка у відділення, 3–5 днів',
    price: 50,
    freeFrom: FREE_DELIVERY_FROM,
    needsAddress: true,
  },
  {
    id: 'pickup',
    label: 'Самовивіз з аптеки',
    description: 'Без оплати доставки, після підтвердження замовлення',
    price: 0,
    needsAddress: false,
  },
]

export const paymentOptions: PaymentOption[] = [
  {
    id: 'card',
    label: 'Картка онлайн',
    description: 'Visa, Mastercard, Apple Pay',
    fee: 0,
  },
  {
    id: 'cod',
    label: 'Накладений платіж',
    description: 'Оплата при отриманні',
    fee: 20,
  },
]

export const promoCodes: Record<string, number> = {
  PILLS10: 10,
}

export function getDeliveryOption(id: DeliveryId) {
  return deliveryOptions.find((option) => option.id === id) ?? deliveryOptions[0]
}

export function getPaymentOption(id: PaymentId) {
  return paymentOptions.find((option) => option.id === id) ?? paymentOptions[0]
}

export function getDeliveryCost(option: DeliveryOption, subtotal: number) {
  if (option.freeFrom !== undefined && subtotal >= option.freeFrom) return 0
  return option.price
}

export function getDiscount(subtotal: number, percent: number) {
  return Math.round((subtotal * percent) / 100)
}
