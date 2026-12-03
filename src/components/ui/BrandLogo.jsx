import React from 'react'
import { cn } from '../../utils/cn'

export function BrandLogo({ variant = 'light', className = '' }) {
  const isDarkBg = variant === 'dark'

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      {/* PGH Monogram Badge */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="pgh-badge-clip">
            <rect width="44" height="44" rx="10" />
          </clipPath>
        </defs>
        <g clipPath="url(#pgh-badge-clip)">
          {/* Logo Background */}
          <rect width="44" height="44" fill="#0086D6" />
          {/* Logo Bottom Curved Section */}
          <path d="M0 30C12 24 32 24 44 30V44H0V30Z" fill="#003B71" />
          {/* PGH Monogram */}
          <text
            x="22"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="-0.4"
            fontFamily="Manrope, sans-serif"
          >
            PGH
          </text>
        </g>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-[17px] sm:text-[19px] font-extrabold tracking-tight">
          <span className={isDarkBg ? 'text-[#FFFFFF]' : 'text-[#003B71]'}>
            PrinterGuides
          </span>
          <span className="text-[#00AEEF] ml-1">Hub</span>
        </span>
      </div>
    </div>
  )
}
