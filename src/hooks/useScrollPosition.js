import { useState, useEffect } from 'react'

/**
 * Returns true once the page is scrolled past `threshold` px. Unlike useScrollPosition, it only
 * re-renders when that boolean flips, not on every scroll event.
 */
export function useIsScrolled(threshold = 0) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const update = () => setIsScrolled(window.pageYOffset > threshold)

    window.addEventListener('scroll', update, { passive: true })
    update()

    return () => window.removeEventListener('scroll', update)
  }, [threshold])

  return isScrolled
}
