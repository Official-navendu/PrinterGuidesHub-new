import React from 'react'
import { cn } from '../../utils/cn'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none'

  const variants = {
    primary: 'bg-[#F97316] hover:bg-[#111827] text-white shadow-md shadow-[#F97316]/20 border border-transparent',
    outline: 'border-2 border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white bg-transparent shadow-sm',
    white: 'bg-white text-[#F97316] hover:bg-brand-50 shadow-md border border-brand-100',
    dark: 'bg-[#111827] text-white hover:bg-[#F97316] shadow-md border border-[#F97316]/30',
    ghost: 'text-ink-700 hover:bg-brand-100 hover:text-[#111827] bg-transparent'
  }

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5'
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  )
}
