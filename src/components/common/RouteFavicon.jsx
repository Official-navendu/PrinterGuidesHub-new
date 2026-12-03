import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// These routes keep their original (pre-rebrand) favicon untouched.
const LEGACY_FAVICON_ROUTES = [
  '/easy-step-by-step-setup-guide',
  '/find-printer',
  '/set-up-your-printer',
  '/printer-setup-error'
]

const LEGACY_ICON = '/legacy/favicon.png'
const LEGACY_APPLE_ICON = '/legacy/apple-touch-icon.png'

/**
 * Applies the Printer Guides Hub favicon (declared in index.html) on all editable
 * routes, and swaps back to the legacy favicon only on the protected routes.
 */
export function RouteFavicon() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalized = pathname.replace(/\/+$/, '') || '/'
    const useLegacy = LEGACY_FAVICON_ROUTES.includes(normalized)

    document
      .querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')
      .forEach((link) => {
        if (!link.dataset.defaultHref) {
          link.dataset.defaultHref = link.getAttribute('href')
        }
        const isApple = link.getAttribute('rel') === 'apple-touch-icon'
        const nextHref = useLegacy
          ? (isApple ? LEGACY_APPLE_ICON : LEGACY_ICON)
          : link.dataset.defaultHref
        if (link.getAttribute('href') !== nextHref) {
          link.setAttribute('href', nextHref)
        }
      })
  }, [pathname])

  return null
}
