import React, { useEffect, useRef } from 'react'
import { useCart } from '../../context/CartContext'
import { User, LogIn, UserPlus, Package, Heart, LogOut, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AccountDropdown() {
  const { isAccountOpen, setIsAccountOpen } = useCart()
  const dropdownRef = useRef(null)

  const storedUser = localStorage.getItem('nova_ink_user')
  const user = storedUser ? JSON.parse(storedUser) : null

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsAccountOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isAccountOpen) {
        setIsAccountOpen(false)
      }
    }
    if (isAccountOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAccountOpen, setIsAccountOpen])

  const handleLogout = () => {
    localStorage.removeItem('nova_ink_user')
    localStorage.removeItem('nova_ink_token')
    setIsAccountOpen(false)
    window.location.href = '/login'
  }

  if (!isAccountOpen) return null

  return (
    <div
      ref={dropdownRef}
      className="absolute right-12 top-14 w-64 bg-white rounded-2xl shadow-2xl border border-brand-200/90 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
    >
      <div className="px-4 py-3 border-b border-brand-100 bg-brand-50/50">
        {user ? (
          <>
            <p className="text-xs font-black text-[#111827] truncate">
              {user.name || user.firstName || 'User Account'}
            </p>
            <p className="text-[11px] text-ink-500 font-medium truncate">{user.email}</p>
          </>
        ) : (
          <>
            <p className="text-xs font-extrabold text-[#111827] uppercase">Welcome to Printer Guides Hub</p>
            <p className="text-[11px] text-ink-500 font-normal">Manage your account & orders</p>
          </>
        )}
      </div>

      <div className="py-1">
        {!user ? (
          <>
            <Link
              to="/login"
              onClick={() => setIsAccountOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-ink-700 hover:text-[#F97316] hover:bg-brand-50/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <LogIn className="w-4 h-4 text-ink-400" />
                <span>Login</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-brand-200" />
            </Link>
            <Link
              to="/register"
              onClick={() => setIsAccountOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-ink-700 hover:text-[#F97316] hover:bg-brand-50/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <UserPlus className="w-4 h-4 text-ink-400" />
                <span>Register</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-brand-200" />
            </Link>
          </>
        ) : (
          <Link
            to="/my-orders"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-ink-700 hover:text-[#F97316] hover:bg-brand-50/50 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Package className="w-4 h-4 text-ink-400" />
              <span>My Orders</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-brand-200" />
          </Link>
        )}

        <Link
          to="/shop"
          onClick={() => setIsAccountOpen(false)}
          className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-ink-700 hover:text-[#F97316] hover:bg-brand-50/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-ink-400" />
            <span>Browse Products</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-brand-200" />
        </Link>
      </div>

      {user && (
        <div className="pt-1 border-t border-brand-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50/60 transition-colors text-left cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  )
}
