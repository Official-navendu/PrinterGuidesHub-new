import React from 'react'
import { faqData } from '../../data/faq'
import { Accordion } from '../ui/Accordion'
import { SupportCard } from '../ui/SupportCard'

export function FAQSection() {
  return (
    <section id="support" className="py-8 lg:py-10 max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* Left Column FAQ List */}
        <div className="lg:col-span-8 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#003B71] tracking-tight uppercase mb-6">
              FREQUENTLY ASKED <span className="text-[#0086D6]">QUESTIONS</span>
            </h2>
          </div>

          <Accordion items={faqData} defaultOpen={0} />
        </div>

        {/* Right Column Support Card */}
        <div className="lg:col-span-4 h-full">
          <SupportCard />
        </div>

      </div>
    </section>
  )
}
