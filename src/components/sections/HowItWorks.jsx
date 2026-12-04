import React from 'react'
import { howItWorksData } from '../../data/howItWorks'
import { Search, ShoppingCart, PackageCheck, Printer } from 'lucide-react'

export function HowItWorks() {
  const iconMap = {
    Search,
    ShoppingCart,
    PackageCheck,
    Printer
  }

  return (
    <section className="py-12 lg:py-20 max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
      <div className="text-center mb-12 sm:mb-8">
        <span className="text-xs font-extrabold text-[#F97316] uppercase tracking-widest bg-brand-50 border border-brand-100 px-3.5 py-1.5 rounded-full inline-block mb-3">
          SIMPLE SHOPPING PROCESS
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111827] tracking-tight uppercase">
          HOW IT <span className="text-[#F97316]">WORKS</span>
        </h2>
      </div>

      <div className="relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-brand-200 z-0" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {howItWorksData.map((item) => {
            const Icon = iconMap[item.icon] || Search
            return (
              <div key={item.step} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#F97316]/20 shadow-lg flex items-center justify-center text-[#F97316] mb-6 group-hover:bg-[#F97316] group-hover:text-white group-hover:border-[#F97316] transition-all duration-300 transform group-hover:scale-110">
                  <Icon className="w-9 h-9" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#111827] uppercase tracking-wider mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-500 font-normal leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
