import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Phone, MapPin, Facebook, Linkedin, ChevronDown, ShieldCheck } from 'lucide-react'
import { cn } from '../../utils/cn'
import { BrandLogo } from '../ui/BrandLogo'

export function Footer() {
  const [openSection, setOpenSection] = useState(null)

  const toggleMobileSection = (title) => {
    setOpenSection(openSection === title ? null : title)
  }

  const shopLinks = [
    { name: 'Home Printers', href: '/categories/home-printers' },
    { name: 'Office Printers', href: '/categories/office-printers' },
    { name: 'Laser Printers', href: '/categories/laser-printers' },
    { name: 'Inkjet Printers', href: '/categories/inkjet-printers' }
  ]

  const companyLinks = [
    { name: 'About Us', href: '/about-us' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Categories', href: '/categories' },
    { name: 'Support', href: '/support' },
    { name: 'Contact Us', href: '/contact-us' }
  ]

  const supportLinks = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
    { name: 'Return Policy', href: '/return-policy' },
    { name: "Buyer's Guide", href: '/buyers-guide' }
  ]

  return (
    <footer className="bg-[#003B71] text-slate-300 pt-16 sm:pt-20 pb-6 border-t border-[#0086D6]/30 relative z-10">
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        {/* Highlighted Top Disclaimer Box */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-[#002952] border border-[#0086D6]/40 shadow-md">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
            <div className="text-[11px] sm:text-xs text-slate-200 leading-relaxed font-medium">
              <span className="font-extrabold text-[#00AEEF] uppercase tracking-wider block mb-1">
                IMPORTANT DISCLAIMER &amp; NOTICE
              </span>
              <p>
                Printer Guides Hub is an independent onsite repair company and HP Partner. We are not HP Inc. or any other printer manufacturer, and this is not an official HP website. All work is performed in person at your home or office. Images of HP products are shown for identification and informational purposes only; HP and all related product names, logos, and images are trademarks and property of HP Inc.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4" aria-label="Printer Guides Hub Home">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-5 font-medium">
              Your trusted partner for printers, supplies, and accessories.
            </p>
            <div className="flex items-center gap-2.5">
              <a 
                href="https://www.facebook.com/printerguideshub/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook" 
                className="w-8 h-8 rounded-full bg-[#002952] border border-[#0086D6]/40 hover:bg-[#0086D6] text-slate-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/company/printer-guides-hub/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn" 
                className="w-8 h-8 rounded-full bg-[#002952] border border-[#0086D6]/40 hover:bg-[#0086D6] text-slate-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* SHOP Column */}
          <div>
            <div
              className="flex justify-between items-center md:block cursor-pointer md:cursor-auto"
              onClick={() => toggleMobileSection('SHOP')}
            >
              <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                SHOP
              </h4>
              <ChevronDown className="w-4 h-4 md:hidden text-slate-400" />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'SHOP' ? 'block' : 'hidden md:block')}>
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="hover:text-[#0086D6] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY Column */}
          <div>
            <div
              className="flex justify-between items-center md:block cursor-pointer md:cursor-auto"
              onClick={() => toggleMobileSection('COMPANY')}
            >
              <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                COMPANY
              </h4>
              <ChevronDown className="w-4 h-4 md:hidden text-slate-400" />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'COMPANY' ? 'block' : 'hidden md:block')}>
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="hover:text-[#0086D6] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT Column */}
          <div>
            <div
              className="flex justify-between items-center md:block cursor-pointer md:cursor-auto"
              onClick={() => toggleMobileSection('SUPPORT')}
            >
              <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
                SUPPORT
              </h4>
              <ChevronDown className="w-4 h-4 md:hidden text-slate-400" />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'SUPPORT' ? 'block' : 'hidden md:block')}>
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="hover:text-[#0086D6] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT US Column */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3">
              CONTACT US
            </h4>
            <ul className="space-y-3 text-[11px] mb-4">
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
                <a href="https://printerguideshub.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00AEEF] transition-colors">
                  printerguideshub.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
                <a href="tel:+12137565298" className="hover:text-[#00AEEF] transition-colors whitespace-nowrap">
                  +1 213-756-5298
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  8787 Shenandoah Park Dr, Apt 826, Shenandoah, TX
                </span>
              </li>
            </ul>

            {/* Trust Badges: Google Safe Browsing & Trustpilot */}
            <div className="mt-4 flex flex-row items-center gap-2.5 flex-nowrap sm:flex-wrap lg:flex-nowrap">
              <a
                href="https://transparencyreport.google.com/safe-browsing/search?url=https:%2F%2Fprinterguideshub.com%2F&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center shrink-0 transition-transform duration-300 ease-in-out hover:scale-[1.02] transform-gpu"
                title="Verify Google Safe Browsing Security Status"
              >
                <img
                  src="/images/google-safe-browsing.png"
                  alt="Google Safe Browsing Verified"
                  className="w-[98px] sm:w-[105px] h-auto object-contain block rounded-[6px] shrink-0"
                />
              </a>

              <a
                href="https://www.trustpilot.com/review/printerguideshub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center shrink-0 transition-transform duration-300 ease-in-out hover:scale-[1.02] transform-gpu"
                title="Printer Guides Hub Trustpilot Reviews"
              >
                <img
                  src="/images/trustpilot-badge.png"
                  alt="Printer Guides Hub Trustpilot Reviews"
                  className="w-[98px] sm:w-[105px] h-auto object-contain block rounded-[6px] shrink-0"
                />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright & Payment Badges */}
        <div className="pt-6 border-t border-[#0086D6]/30 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]">
          <p className="text-slate-300 font-medium">
            © 2026 Printer Guides Hub. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-[#002952] border border-[#0086D6]/40 rounded font-bold text-[9px] text-white">Pay on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
