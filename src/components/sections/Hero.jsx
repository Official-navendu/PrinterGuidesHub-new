import React from 'react'
import { Link } from 'react-router-dom'

export function Hero() {
  const features = [
    'Genuine Products',
    'Fast U.S. Shipping',
    'Secure Checkout',
    'Expert Support'
  ]

  return (
    <section
      className="relative isolate overflow-hidden flex items-center min-h-[600px] sm:min-h-[620px] lg:min-h-[680px] pt-[112px] sm:pt-[120px] lg:pt-[128px] pb-16 sm:pb-20 bg-white font-['Manrope',sans-serif]"
      aria-label="Printer Guides Hub – HP printers and genuine supplies"
    >
      {/* Preload hero background for zero layout shift */}
      <link rel="preload" as="image" href="/images/TRY.png" />

      {/* Full-width background image, starting right below the fixed header so no part of it is hidden */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[73px] sm:top-[81px] -z-10 bg-[#111827] bg-[url('/images/TRY.png')] bg-cover bg-no-repeat bg-[position:72%_center] sm:bg-[position:80%_center] lg:bg-right"
      >
        {/* Readability overlay: charcoal fades from the left so the image stays visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 via-[#111827]/70 to-[#111827]/25 lg:from-[#111827]/85 lg:via-[#111827]/50 lg:to-transparent" />
      </div>

      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 w-full">
        {/* Left-side content overlaid on the image */}
        <div className="max-w-[34rem] lg:max-w-xl text-left space-y-5 sm:space-y-6">
          <div>
            <span className="text-[11px] sm:text-xs font-extrabold text-[#FFB020] uppercase tracking-widest bg-white/10 border border-white/20 backdrop-blur-xs px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              TRUSTED HP PRINTING SOLUTIONS
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-[1.1] uppercase drop-shadow-sm">
              Print Smarter at <span className="whitespace-nowrap text-[#F97316]">Home &amp; Work</span>
            </h1>
          </div>

          <p className="text-sm sm:text-base text-white/85 font-medium leading-relaxed max-w-md">
            Reliable printers, genuine ink and toner, and expert help, all in one place.
          </p>

          {/* Checklist items */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3 pt-1">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-white/10 border border-white/25 text-[#FFB020] flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 fill-current stroke-current stroke-[2]" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" fill="none" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-extrabold text-white tracking-wide uppercase">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3">
            <Link to="/shop">
              <button className="bg-[#F97316] text-white font-extrabold text-xs uppercase tracking-wider px-7 sm:px-8 py-4 rounded-xl shadow-lg shadow-[#F97316]/30 hover:bg-[#FFB020] hover:text-[#111827] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                SHOP HP CATALOG
              </button>
            </Link>
            <Link to="/solutions">
              <button className="bg-transparent border-2 border-white/80 text-white font-extrabold text-xs uppercase tracking-wider px-6 sm:px-7 py-[14px] rounded-xl hover:bg-white hover:text-[#111827] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                EXPLORE SOLUTIONS
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
