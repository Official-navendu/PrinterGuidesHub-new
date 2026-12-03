import React from 'react'
import { cn } from '../../utils/cn'

export const SITE_LOGO_SRC = '/images/logo-main.png'

/**
 * Official Printer Guides Hub logo (public/images/logo-main.png, 1138x836).
 * Height-constrained with automatic width so the original aspect ratio is preserved.
 */
export function SiteLogo({ className = '', alt = 'Printer Guides Hub', loading = 'eager' }) {
  return (
    <img
      src={SITE_LOGO_SRC}
      alt={alt}
      width={1138}
      height={836}
      loading={loading}
      decoding="async"
      className={cn('block h-11 sm:h-12 w-auto max-w-none object-contain select-none', className)}
      draggable="false"
    />
  )
}
