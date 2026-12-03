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
      className="relative pt-[88px] sm:pt-[96px] md:pt-[102px] lg:pt-[108px] pb-10 sm:pb-16 lg:pb-24 text-slate-900 overflow-hidden min-h-0 sm:min-h-[520px] lg:min-h-[560px] flex items-center bg-none sm:bg-[url('/images/TRY.png')] sm:bg-contain sm:bg-right sm:bg-no-repeat bg-[#EFF6FC] border-b border-slate-100 font-['Manrope',sans-serif]"
    >
      {/* Preload hero images for zero layout shift */}
      <link rel="preload" as="image" href="/images/TRY.png" media="(min-width: 640px)" />
      <link rel="preload" as="image" href="/images/hero/hero-mobile.png" media="(max-width: 639px)" />

      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 relative z-10 w-full">
        {/* Left Side Content Container */}
        <div className="max-w-xl lg:max-w-2xl text-left space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-extrabold text-[#0086D6] uppercase tracking-widest bg-blue-50/90 border border-blue-100/90 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-xs mb-3 font-['Manrope',sans-serif]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0086D6]" />
              TRUSTED HP PRINTING SOLUTIONS
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-[#003B71] tracking-tight leading-[1.1] uppercase">
              Print Smarter at <span className="whitespace-nowrap">Home &amp; Work</span>
            </h1>
          </div>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
            Reliable printers, genuine ink and toner, and expert help, all in one place.
          </p>

          {/* Checklist items horizontal row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0086D6] flex items-center justify-center shrink-0 shadow-xs">
                  <svg className="w-3 h-3 fill-current stroke-current stroke-[2]" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" fill="none" />
                  </svg>
                </div>
                <span className="text-xs font-extrabold text-slate-800 tracking-wide uppercase">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link to="/shop">
              <button className="bg-[#0086D6] text-white font-extrabold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg shadow-[#0086D6]/25 hover:bg-[#003B71] hover:shadow-xl hover:shadow-[#0086D6]/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                SHOP HP CATALOG
              </button>
            </Link>
            <Link to="/solutions">
              <button className="bg-white border-2 border-[#0086D6] text-[#0086D6] font-extrabold text-xs uppercase tracking-wider px-7 py-4 rounded-xl hover:bg-blue-50/80 hover:-translate-y-0.5 shadow-xs transition-all duration-200 cursor-pointer">
                EXPLORE SOLUTIONS
              </button>
            </Link>
          </div>
        </div>

        {/* MOBILE ONLY: Provided image rendered BELOW the Hero content */}
        <div className="block sm:hidden mt-8 w-full flex justify-center">
          <img
            src="/images/hero/hero-mobile.png"
            alt="HP Printer & Printing Supplies"
            className="w-full h-auto max-w-md object-contain"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}
