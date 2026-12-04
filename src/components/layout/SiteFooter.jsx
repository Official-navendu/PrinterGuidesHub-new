import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Phone, MapPin, ChevronDown, ShieldCheck } from 'lucide-react'
import { cn } from '../../utils/cn'
import { SiteLogo } from '../ui/SiteLogo'

// Footer colour classes (Printer Guides Hub orange/charcoal theme), shared by every page that renders SiteFooter.
const THEMES = {
  brand: {
    footer: 'bg-[#111827] text-white/70 pt-16 sm:pt-20 pb-6 border-t border-[#F97316]/30 relative z-10',
    noticeBox: 'mb-10 p-4 sm:p-5 rounded-2xl bg-white/5 border border-[#F97316]/40 shadow-md',
    noticeIcon: 'w-5 h-5 text-[#FFB020] shrink-0 mt-0.5',
    noticeText: 'text-[11px] sm:text-xs text-white/80 leading-relaxed font-medium',
    noticeTitle: 'font-extrabold text-[#FFB020] uppercase tracking-wider block mb-1',
    intro: 'text-[11px] text-white/70 leading-relaxed font-medium',
    chevron: 'w-4 h-4 md:hidden text-white/50',
    navLink: 'hover:text-[#F97316] transition-colors',
    contactIcon: 'w-4 h-4 text-[#FFB020] shrink-0 mt-0.5',
    contactLink: 'hover:text-[#F97316] transition-colors',
    contactPhone: 'hover:text-[#F97316] transition-colors whitespace-nowrap',
    bottomBar: 'pt-6 border-t border-[#F97316]/30 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]',
    copyright: 'text-white/70 font-medium',
    badge: 'px-2 py-1 bg-white/5 border border-[#F97316]/40 rounded font-bold text-[9px] text-white'
  }
}

// Business contact details shown in the footer on every page that renders SiteFooter.
const CONTACT = {
  phone: '1833-235-5889',
  tel: 'tel:18332355889',
  address: '32850 Mesa Dr, Lake Elsinore, CA 92530'
}

export function SiteFooter() {
  const [openSection, setOpenSection] = useState(null)
  const t = THEMES.brand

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
    <footer className={t.footer}>
      <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
        {/* Highlighted Top Disclaimer Box */}
        <div className={t.noticeBox}>
          <div className="flex items-start gap-3">
            <ShieldCheck className={t.noticeIcon} />
            <div className={t.noticeText}>
              <span className={t.noticeTitle}>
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
              <SiteLogo className="h-16 sm:h-20" loading="lazy" />
            </Link>
            <p className={t.intro}>
              Your trusted partner for printers, supplies, and accessories.
            </p>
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
              <ChevronDown className={t.chevron} />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'SHOP' ? 'block' : 'hidden md:block')}>
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={t.navLink}>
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
              <ChevronDown className={t.chevron} />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'COMPANY' ? 'block' : 'hidden md:block')}>
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={t.navLink}>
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
              <ChevronDown className={t.chevron} />
            </div>
            <ul className={cn('space-y-2 text-[11px]', openSection === 'SUPPORT' ? 'block' : 'hidden md:block')}>
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={t.navLink}>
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
            <ul className="space-y-3 text-[11px]">
              <li className="flex items-start gap-2.5">
                <Globe className={t.contactIcon} />
                <a href="https://printerguideshub.com" target="_blank" rel="noopener noreferrer" className={t.contactLink}>
                  printerguideshub.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className={t.contactIcon} />
                <a href={CONTACT.tel} className={t.contactPhone}>
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className={t.contactIcon} />
                <span className="leading-relaxed">
                  {CONTACT.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Payment Badges */}
        <div className={t.bottomBar}>
          <p className={t.copyright}>
            © 2026 Printer Guides Hub. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className={t.badge}>Pay on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
