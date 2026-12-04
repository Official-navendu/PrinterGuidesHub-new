import React, { useState, lazy, Suspense } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Search, User, Printer, Menu, X } from 'lucide-react'
import { useIsScrolled } from '../../hooks/useScrollPosition'
import { useCart } from '../../context/CartContext'
import { Button } from '../ui/Button'
import { CartDrawer } from '../cart/CartDrawer'
import { AccountDropdown } from '../account/AccountDropdown'
import { cn } from '../../utils/cn'
import { SiteLogo } from '../ui/SiteLogo'

// Loaded on demand: it pulls in the full product catalogue for searching.
const SearchModal = lazy(() => import('../search/SearchModal').then((m) => ({ default: m.SearchModal })))

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isScrolled = useIsScrolled(15)
  const { totalItems, setIsCartOpen, isSearchOpen, setIsSearchOpen, setIsAccountOpen } = useCart()

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Categories', href: '/categories' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Support', href: '/support' },
    { name: 'Blog', href: '/blog' }
  ]

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white/90 backdrop-blur-xs border-b border-brand-100 py-4'
        )}
      >
        <div className="max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center group shrink-0" aria-label="Printer Guides Hub Home">
              <SiteLogo className="h-10 sm:h-12 transition-transform duration-300 group-hover:scale-[1.02]" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      'text-xs font-extrabold tracking-wide uppercase transition-colors hover:text-[#F97316]',
                      isActive ? 'text-[#F97316]' : 'text-ink-700'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Right Action Icons */}
            <div className="hidden sm:flex items-center space-x-3">
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="p-2 text-ink-700 hover:text-[#F97316] hover:bg-brand-100 rounded-full transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsAccountOpen(prev => !prev)}
                aria-label="Account"
                title="Account"
                className="p-2 text-ink-700 hover:text-[#F97316] hover:bg-brand-100 rounded-full transition-colors cursor-pointer"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
                title="Cart / Products"
                className="p-2 text-ink-700 hover:text-[#F97316] hover:bg-brand-100 rounded-full transition-colors relative cursor-pointer"
              >
                <Printer className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#F97316] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <Link to="/contact">
                <Button variant="primary" size="sm" className="font-bold tracking-wide rounded-full px-5 py-2">
                  Get a Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Cart"
                className="p-2 text-ink-700 relative"
              >
                <Printer className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-[#F97316] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-ink-700 hover:text-[#F97316] focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Account Dropdown */}
          <AccountDropdown />
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-brand-200 px-4 pt-3 pb-6 shadow-xl">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-base font-semibold py-2 px-3 rounded-lg transition-colors',
                      isActive
                        ? 'text-[#F97316] bg-brand-50/50 font-bold'
                        : 'text-ink-700 hover:bg-brand-50'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-2 border-t border-brand-100 flex flex-col gap-3">
                <button
                  onClick={() => { setMobileMenuOpen(false); setIsSearchOpen(true); }}
                  className="flex items-center gap-2 text-sm font-semibold text-ink-700 py-2 px-3 hover:bg-brand-50 rounded-lg"
                >
                  <Search className="w-4 h-4 text-[#F97316]" /> Search Products
                </button>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="md" className="w-full font-bold">
                    Get a Quote
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Global Drawers & Modals */}
      <CartDrawer />
      {/* Search (and its product index) loads only when the user opens it */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal />
        </Suspense>
      )}
    </>
  )
}
