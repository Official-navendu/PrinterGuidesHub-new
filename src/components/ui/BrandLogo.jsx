import React from 'react'
import { SiteLogo } from './SiteLogo'

/**
 * Legacy brand-logo API kept for compatibility. Renders the official
 * Printer Guides Hub logo (public/images/logo-main.png) instead of the old SVG monogram.
 */
export function BrandLogo({ className = '' }) {
  return <SiteLogo className={className} />
}
