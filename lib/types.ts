export type CategorySlug = 'liky' | 'bady' | 'medtekhnika' | 'dytiachi'

export type ProductForm = 'Таблетки' | 'Капсули' | 'Краплі' | 'Сироп' | 'Спрей' | 'Жувальні' | 'Пристрій'

export type Category = {
  slug: CategorySlug
  title: string
  description: string
}

export type Brand = {
  slug: string
  name: string
  description: string
}

export type Variant = {
  id: string
  label: string
  price: number
  oldPrice?: number
  inStock: boolean
}

export type DescriptionSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type Spec = {
  label: string
  value: string
}

export type Product = {
  slug: string
  name: string
  brandSlug: string
  category: CategorySlug
  form: ProductForm
  summary: string
  variantAxis: string
  variants: Variant[]
  images: string[]
  badges: string[]
  specs: Spec[]
  description: DescriptionSection[]
  popularity: number
  addedAt: string
}

export type Review = {
  id: string
  productSlug: string
  author: string
  rating: number
  date: string
  title: string
  body: string
  verifiedPurchase: boolean
}
