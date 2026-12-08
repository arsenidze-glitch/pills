const FLY_DURATION_MS = 700

/** Animates a copy of the product image into the header cart icon. Skipped for reduced motion. */
export function flyToCart(source: HTMLElement | null) {
  const image = source?.querySelector('img')
  const target = document.querySelector<HTMLElement>('[data-cart-icon]')
  if (!image || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const from = image.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const clone = image.cloneNode(true) as HTMLImageElement
  clone.alt = ''
  Object.assign(clone.style, {
    position: 'fixed',
    top: `${from.top}px`,
    left: `${from.left}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: '0',
    objectFit: 'contain',
    zIndex: '100',
    pointerEvents: 'none',
  })
  document.body.append(clone)

  const deltaX = to.left + to.width / 2 - (from.left + from.width / 2)
  const deltaY = to.top + to.height / 2 - (from.top + from.height / 2)
  const animation = clone.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${deltaX}px, ${deltaY}px) scale(0.15)`, opacity: 0.3 },
    ],
    { duration: FLY_DURATION_MS, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' },
  )
  animation.onfinish = () => clone.remove()
  animation.oncancel = () => clone.remove()
}
