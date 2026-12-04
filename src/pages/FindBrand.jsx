import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { webp } from '../utils/image'

// Step between /easy-step-by-step-setup-guide and /find-printer. Every brand leads to the same printer finder.
const BRANDS = [
  { name: 'HP', logo: '/images/brands/hp.png' },
  { name: 'Canon', logo: '/images/brands/canon.jpg' },
  { name: 'Epson', logo: '/images/brands/epson.jpg' },
  { name: 'Brother', logo: '/images/brands/brother.png' }
]

export function FindBrand() {
  useEffect(() => {
    document.title = 'Select Your Printer Brand | PRINTER GUIDES HUB'
  }, [])

  return (
    <main className="min-h-[100dvh] bg-white flex items-center justify-center px-4 py-8 sm:px-6 font-['Manrope',sans-serif]">
      <div className="w-full max-w-5xl">
        <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
          Select Your Printer Brand
        </h1>

        <ul className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {BRANDS.map((brand) => (
            <li key={brand.name}>
              <Link
                to="/find-printer"
                aria-label={`${brand.name} printers`}
                className="group block h-full rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                <div className="aspect-[4/3] w-full flex items-center justify-center bg-white">
                  <img
                    src={webp(brand.logo)}
                    alt={`${brand.name} logo`}
                    className="max-h-full max-w-full w-full h-full object-contain"
                    loading="eager"
                    decoding="async"
                    draggable="false"
                  />
                </div>
                <span className="mt-2 sm:mt-3 block text-center text-xs sm:text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">
                  {brand.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
