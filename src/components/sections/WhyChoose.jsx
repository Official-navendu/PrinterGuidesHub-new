import React from 'react'
import { Printer, Tag, Truck, Headphones } from 'lucide-react'

export function WhyChoose() {
  const whyChooseList = [
    {
      id: 1,
      icon: Printer,
      title: 'Trusted Quality Products',
      description: 'Every printer, accessory, and printing supply in our collection is carefully selected to meet high standards for performance, reliability, and everyday use.'
    },
    {
      id: 2,
      icon: Tag,
      title: 'Competitive Everyday Pricing',
      description: 'Get great value on printers and printing essentials with transparent pricing, regular deals, and no unnecessary markups.'
    },
    {
      id: 3,
      icon: Truck,
      title: 'Fast & Reliable Shipping',
      description: 'We process orders quickly and ship across the United States so you can receive your products with confidence and minimal downtime.'
    },
    {
      id: 4,
      icon: Headphones,
      title: 'Dedicated Customer Support',
      description: 'Need help choosing a printer or tracking an order? Our knowledgeable support team is here to assist before and after your purchase.'
    }
  ]

  return (
    <section className="py-8 lg:py-10 max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
      <div className="bg-white border border-brand-200/80 rounded-3xl p-8 sm:p-12 lg:p-14 text-[#111827] shadow-xl relative overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-extrabold text-[#F97316] uppercase tracking-widest bg-brand-50 border border-brand-100 px-3.5 py-1.5 rounded-full inline-block mb-3">
            WHAT SETS US APART
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#111827] mb-3">
            Everything You Need. <span className="text-[#F97316]">Nothing You Don't.</span>
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 font-medium leading-relaxed">
            We're here to make buying printers and printing supplies simple. From trusted products and fair pricing to fast shipping and helpful support, every part of the experience is built with our customers in mind.
          </p>
        </div>

        {/* 4 Bordered Lightweight Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseList.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.id}
                className="bg-white border border-brand-200/90 hover:border-[#F97316] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-xs group flex flex-col justify-between cursor-default"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 text-[#F97316] flex items-center justify-center mb-5 group-hover:bg-[#F97316] group-hover:text-white transition-colors duration-300 shrink-0">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#111827] mb-2 uppercase tracking-wide group-hover:text-[#F97316] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-ink-600 font-medium leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
