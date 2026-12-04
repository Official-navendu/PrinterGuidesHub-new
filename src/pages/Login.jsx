import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar } from '../components/layout/Navbar'
import { SiteFooter as Footer } from '../components/layout/SiteFooter'
import { SiteLogo } from '../components/ui/SiteLogo'
import { Newsletter } from '../components/sections/Newsletter'
import { Mail, Lock, LogIn, CheckCircle2, AlertCircle } from 'lucide-react'
import { loginUser } from '../services/apiService'
import { webp } from '../utils/image'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    try {
      const authResult = await loginUser({ email: email.trim(), password })

      if (!authResult.success) {
        setError(authResult.error || 'Authentication failed. Please try again.')
        return
      }

      localStorage.setItem('nova_ink_user', JSON.stringify(authResult.user))

      setSuccess('Signed in successfully! Redirecting...')
      setTimeout(() => {
        navigate('/shop')
      }, 1000)
    } catch (err) {
      console.error('Login processing error:', err)
      setError('An error occurred while logging in. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#F9F9FA] font-['Manrope',sans-serif] flex flex-col justify-between selection:bg-[#F97316] selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-16 px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 max-w-5xl lg:max-w-6xl xl:max-w-[1340px] mx-auto w-full flex-1 flex flex-col justify-center">
        
        {/* Smooth Horizontal Slide Transition (Zero Rotate / Zero Flip / Zero Flicker) */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="w-full"
        >
          {/* Border-Only Layout (No Heavy Cards / No Large Shadows) */}
          <div className="border border-brand-200/90 rounded-[20px] bg-transparent overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[520px]">
              
              {/* Left Side: Uploaded Auth Hero Image */}
              <div className="md:col-span-6 lg:col-span-5 p-3 md:p-4 flex items-center justify-center">
                <div className="w-full h-full min-h-[320px] md:min-h-[480px] relative overflow-hidden rounded-[20px]">
                  <img
                    src={webp('/images/auth_hero.jpg')}
                    width={683}
                    height={1024}
                    decoding="async"
                    alt="PRINTER GUIDES HUB Customer Support & Office Printing"
                    className="w-full h-full object-cover rounded-[20px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 via-transparent to-transparent rounded-[20px] p-6 flex flex-col justify-end text-white">
                    <span className="text-xs font-black uppercase tracking-widest text-[#F97316] mb-1">
                      PRINTER GUIDES HUB
                    </span>
                    <p className="text-xs font-semibold text-brand-100 leading-relaxed">
                      High-performance printing hardware & genuine supplies for your workspace.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Login Form */}
              <div className="md:col-span-6 lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                
                {/* Brand Logo */}
                <Link to="/" className="inline-block mb-6 self-start" aria-label="Printer Guides Hub Home">
                  <SiteLogo className="h-12 sm:h-14" />
                </Link>

                {/* Header Info */}
                <div className="mb-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316] bg-brand-50 border border-brand-100 px-3.5 py-1 rounded-full inline-block mb-2.5">
                    Welcome Back
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight">
                    Sign In to Your Account
                  </h1>
                  <p className="text-xs text-ink-500 font-medium mt-1">
                    Access your orders, saved products, and account information.
                  </p>
                </div>

                {/* Validation Messages */}
                {error && (
                  <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>{success}</span>
                  </div>
                )}

                {/* Form Fields */}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-ink-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-[52px] pl-11 pr-4 rounded-[12px] border border-brand-200 bg-white text-xs text-[#111827] placeholder-ink-400 font-medium focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-ink-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full h-[52px] pl-11 pr-4 rounded-[12px] border border-brand-200 bg-white text-xs text-[#111827] placeholder-ink-400 font-medium focus:outline-none focus:border-[#F97316] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-ink-600 font-semibold">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded border-brand-200 text-[#F97316] focus:ring-[#F97316]"
                      />
                      <span>Remember Me</span>
                    </label>
                  </div>

                  {/* CTA Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full h-[52px] bg-[#F97316] hover:bg-[#111827] active:bg-[#111827] text-white font-extrabold text-xs uppercase tracking-wider rounded-[12px] shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Sign In</span>
                    </button>
                  </div>
                </form>

                {/* Footer Link to Register */}
                <div className="mt-6 pt-5 border-t border-brand-200/80 text-center text-xs text-ink-500 font-medium">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-[#F97316] font-extrabold hover:underline">
                    Create Account
                  </Link>
                </div>

              </div>

            </div>
          </div>
        </motion.div>

      </main>

      <Newsletter />
      <Footer />
    </div>
  )
}
