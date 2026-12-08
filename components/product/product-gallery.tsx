'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

type ProductGalleryProps = {
  images: string[]
  alt: string
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex] ?? images[0]

  return (
    <div className="flex flex-col gap-4">
      <div data-product-media className="relative aspect-square overflow-hidden rounded-3xl bg-secondary">
        <img
          key={activeImage}
          src={activeImage}
          alt={activeIndex === 0 ? alt : `${alt}, фото ${activeIndex + 1}`}
          className="size-full object-contain p-8 motion-safe:animate-in motion-safe:fade-in duration-300"
        />
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-3 gap-3" aria-label="Фото товару">
          {images.map((src, index) => {
            const isActive = index === activeIndex
            return (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  aria-label={`Фото ${index + 1} з ${images.length}`}
                  className={cn(
                    'flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border bg-secondary p-2 transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
                    isActive ? 'border-primary ring-2 ring-primary/30' : 'border-border hover:border-primary/60',
                  )}
                >
                  <img src={src} alt="" className="size-full object-contain" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
