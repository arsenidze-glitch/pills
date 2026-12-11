import type { MetadataRoute } from 'next'
import { brands } from '@/lib/brands'
import { categories } from '@/lib/categories'
import { products } from '@/lib/products'
import { infoPages } from '@/lib/info'
import { siteConfig } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/catalog/all',
    ...categories.map((category) => `/catalog/${category.slug}`),
    ...brands.map((brand) => `/brand/${brand.slug}`),
    ...Object.keys(infoPages).map((slug) => `/info/${slug}`),
    ...products.map((product) => `/product/${product.slug}`),
  ]

  const lastModified = new Date()
  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified,
  }))
}
