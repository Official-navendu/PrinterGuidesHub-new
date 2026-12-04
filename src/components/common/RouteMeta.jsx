import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { categoriesData } from '../../data/categories'

const SITE = 'PRINTER GUIDES HUB'
const ORIGIN = 'https://printerguideshub.com'
const DEFAULT_IMAGE = `${ORIGIN}/images/logo-main.png`

// These routes manage their own metadata and must stay exactly as they are.
const PROTECTED_ROUTES = ['/easy-step-by-step-setup-guide', '/find-printer', '/set-up-your-printer', '/printer-setup-error']

// Pages that already set their own title/description; only the sharing defaults are reset for them.
const SELF_MANAGED = [/^\/blog(\/|$)/, /^\/product\//, /^\/buyers-guide$/, /^\/privacy-policy$/, /^\/return-policy$/, /^\/terms(-and-conditions)?$/, /^\/find-brand$/]

const PAGES = {
  '/shop': ['Shop HP Printers, Ink & Toner', 'Browse genuine HP home, office, laser and inkjet printers with fast U.S. shipping and secure checkout.'],
  '/categories': ['Printer Categories', 'Explore home, office, laser and inkjet printers to find the right HP printer for your needs.'],
  '/solutions': ['Printing Solutions', 'Printing solutions for homes, home offices and growing businesses, with expert guidance.'],
  '/about': ['About Us', 'Learn about Printer Guides Hub, your trusted source for HP printers, ink, toner and printing help.'],
  '/about-us': ['About Us', 'Learn about Printer Guides Hub, your trusted source for HP printers, ink, toner and printing help.'],
  '/support': ['Support', 'Get help with orders, shipping, returns and choosing the right printer from the Printer Guides Hub team.'],
  '/contact': ['Contact Us', 'Contact Printer Guides Hub by phone or message for help with printers, supplies and orders.'],
  '/contact-us': ['Contact Us', 'Contact Printer Guides Hub by phone or message for help with printers, supplies and orders.'],
  '/search': ['Search Results', null],
  '/login': ['Sign In', null],
  '/register': ['Create an Account', null],
  '/cart': ['Your Cart', null],
  '/checkout': ['Checkout', null],
  '/order-success': ['Order Confirmed', null],
  '/my-orders': ['My Orders', null]
}

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

let defaults = null

/**
 * Keeps the tab title, description and sharing tags in step with the current editable route,
 * falling back to the site defaults from index.html (official logo as the sharing image).
 * Social crawlers read index.html itself, so these tags are mainly for browsers and search engines.
 */
export function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const isProtected = PROTECTED_ROUTES.includes(path)
    // Metric-matched fallback font (see index.css) only on editable pages; protected pages keep the original font stack.
    document.documentElement.classList.toggle('font-fallback', !isProtected)
    if (isProtected) return

    if (!defaults) {
      defaults = {
        title: document.title,
        description: document.head.querySelector('meta[name="description"]')?.getAttribute('content') || ''
      }
    }

    setMeta('property', 'og:url', `${ORIGIN}${path === '/' ? '/' : path}`)
    if (!/^\/blog\//.test(path)) setMeta('property', 'og:image', DEFAULT_IMAGE)
    setMeta('name', 'twitter:image', DEFAULT_IMAGE)
    if (SELF_MANAGED.some((re) => re.test(path))) return

    let title = defaults.title
    let description = defaults.description
    const categoryMatch = path.match(/^\/categor(?:y|ies)\/([^/]+)$/)
    if (categoryMatch) {
      const category = categoriesData.find((c) => c.slug === categoryMatch[1] || c.id === categoryMatch[1])
      if (category) {
        const name = category.title.charAt(0) + category.title.slice(1).toLowerCase()
        title = `${name.replace(/\b\w/g, (ch) => ch.toUpperCase())} | ${SITE}`
        description = category.description || description
      }
    } else if (PAGES[path]) {
      title = `${PAGES[path][0]} | ${SITE}`
      description = PAGES[path][1] || description
    }

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
  }, [pathname])

  return null
}
