import React from 'react'
import { cn } from '../../utils/cn'
import { webp } from '../../utils/image'

export const SITE_LOGO_SRC = '/images/logo-main.png'

/**
 * Official Printer Guides Hub logo (public/images/logo-main.png, 1126x836).
 * Height-constrained with automatic width so the original aspect ratio is preserved.
 * Served as a 400px-wide WebP (sharp up to 3x at the largest 80px display height).
 */
export function SiteLogo({ className = '', alt = 'Printer Guides Hub', loading = 'eager' }) {
  return (
    <img
      src={webp(SITE_LOGO_SRC)}
      alt={alt}
      width={1126}
      height={836}
      loading={loading}
      decoding="async"
      className={cn('block h-11 sm:h-12 w-auto max-w-none object-contain select-none', className)}
      draggable="false"
    />
  )
}
