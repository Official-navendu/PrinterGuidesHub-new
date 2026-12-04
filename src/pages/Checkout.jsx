import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { Navbar } from '../components/layout/Navbar'
import { SiteFooter as Footer } from '../components/layout/SiteFooter'
import { Newsletter } from '../components/sections/Newsletter'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Truck, ArrowRight, AlertCircle, ShoppingBag } from 'lucide-react'
import { placeOrder } from '../services/apiService'
import { productImage } from '../utils/image'

export function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    country: 'United States',
    state: '',
    city: '',
    zip: '',
    address: '',
    apartment: '',
    notes: ''
  })

  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  // Pre-fill logged-in user details if available
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('nova_ink_user')
      if (storedUser) {
        const user = JSON.parse(storedUser)
        setFormData(prev => ({
          ...prev,
          firstName: user.firstName || prev.firstName,
          lastName: user.lastName || prev.lastName,
          email: user.email || prev.email,
          phone: user.phone && user.phone !== 'N/A' ? user.phone : prev.phone
        }))
      }
    } catch (e) {
      console.warn('Logged in user pre-fill check exception:', e)
    }
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (isProcessing) return
    setError('')

    const { firstName, lastName, email, phone, state, city, zip, address } = formData

    // Basic required field check
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !state.trim() || !city.trim() || !zip.trim() || !address.trim()) {
      setError('Please fill in all required fields marked with (*).')
      return
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    if (cartItems.length === 0) {
      setError('Your shopping cart is empty.')
      return
    }

    setIsProcessing(true)

    // Pay on Delivery (POD) Flow
    try {
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paymentMethod: 'cod',
          items: cartItems.map(item => ({ productId: item.id, quantity: item.quantity })),
          customer: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
          },
          billingAddress: {
            street: formData.address,
            city: formData.city,
            state: formData.state,
            zip: formData.zip,
          },
          notes: formData.notes || ''
        }),
      })

      const orderResult = await response.json()

      if (!response.ok || !orderResult.success) {
        const errorMsg = orderResult.error || 'Failed to place order. Please try again.'
        setError(errorMsg)
        setIsProcessing(false)
        return
      }

      const orderId = orderResult.orderId
      const newOrder = orderResult.order || {
        orderId,
        createdAt: new Date().toISOString(),
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        items: [...cartItems],
        subtotal,
        shipping: 0,
        tax: 0,
        total: orderResult.total || subtotal,
        paymentMethod: 'Pay on Delivery (POD)',
        paymentStatus: 'Pay on Delivery — Payment Pending',
        status: 'Order Confirmed',
        billing: { ...formData }
      }

      try {
        const existingOrders = JSON.parse(localStorage.getItem('nova_ink_orders') || '[]')
        const updatedOrders = [newOrder, ...existingOrders]
        localStorage.setItem('nova_ink_orders', JSON.stringify(updatedOrders))
        localStorage.setItem('nova_ink_latest_order', JSON.stringify(newOrder))

        await placeOrder(newOrder)
      } catch (err) {
        console.error('Failed to process order integrations:', err)
      }

      clearCart()
      navigate(`/order-success?orderId=${orderId}`)

    } catch (err) {
      console.error('POD order processing exception:', err)
      setError(err.message || 'An unexpected error occurred while placing your order. Please try again.')
      setIsProcessing(false)
      return
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F9FA] font-['Manrope',sans-serif] flex flex-col justify-between">
        <Navbar />
        <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto w-full text-center flex-1 flex flex-col justify-center">
          <div className="bg-white border border-brand-200/90 rounded-3xl p-10 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-brand-50 text-[#F97316] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-[#111827] uppercase mb-2">YOUR CART IS EMPTY</h1>
            <p className="text-xs text-ink-500 mb-6 font-medium">Add HP printers or supplies to proceed to checkout.</p>
            <Link to="/shop">
              <button className="bg-[#F97316] hover:bg-[#111827] text-white font-extrabold text-xs uppercase px-8 py-3.5 rounded-xl shadow-md cursor-pointer">
                Browse Shop
              </button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F9F9FA] font-['Manrope',sans-serif] flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16 max-w-[1536px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 w-full flex-1">
        
        {/* Page Header */}
        <div className="mb-8">
          <span className="text-xs font-extrabold text-[#F97316] uppercase tracking-widest bg-brand-50 border border-brand-100 px-3.5 py-1.5 rounded-full inline-block mb-3">
            SECURE CHECKOUT
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#111827] uppercase tracking-tight">
            FINAL ORDER <span className="text-[#F97316]">CHECKOUT</span>
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Billing & Shipping Information */}
          <div className="lg:col-span-7 bg-white border border-brand-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-brand-200/50 space-y-6">
            <h2 className="text-lg font-black text-[#111827] uppercase tracking-tight border-b border-brand-100 pb-3 flex items-center gap-2">
              <span>Billing & Shipping Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                Company Name <span className="text-ink-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                Street Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street"
                className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  State / Region <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="NY"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                  ZIP Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  placeholder="10001"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider mb-1.5">
                Order Notes <span className="text-ink-400 font-normal">(Optional)</span>
              </label>
              <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Special delivery instructions or gate code..."
                className="w-full px-4 py-3 rounded-xl border border-brand-200 text-xs text-[#111827] font-medium focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
              />
            </div>
          </div>

          {/* Right Column: Order Summary & Payment Selection */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-brand-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-brand-200/50 space-y-6">
              <h2 className="text-lg font-black text-[#111827] uppercase tracking-tight border-b border-brand-100 pb-3">
                Order Summary ({cartItems.length} items)
              </h2>

              {/* Items breakdown */}
              <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 p-2 bg-brand-50 rounded-xl border border-brand-100">
                    <img src={productImage(item.image, 'thumb')} alt={item.name} decoding="async" className="w-12 h-12 object-contain bg-white rounded-lg p-1 border border-brand-200 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-[#111827] truncate">{item.name}</h4>
                      <p className="text-[11px] text-ink-500 font-medium">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                    </div>
                    <span className="text-xs font-extrabold text-[#111827] shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 pt-4 border-t border-brand-100 text-xs">
                <div className="flex justify-between text-ink-600">
                  <span>Subtotal:</span>
                  <span className="font-extrabold text-[#111827]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Tracked Express Shipping:</span>
                  <span className="font-extrabold text-emerald-600">FREE</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Sales Tax:</span>
                  <span className="font-extrabold text-[#111827]">$0.00</span>
                </div>
                <div className="flex justify-between text-[#111827] text-base font-black pt-3 border-t border-brand-200">
                  <span>Grand Total:</span>
                  <span className="text-[#F97316]">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-brand-100 space-y-3">
                <label className="block text-xs font-extrabold uppercase text-[#111827] tracking-wider">
                  Payment Method
                </label>

                <div className="p-4 rounded-2xl border-2 bg-brand-50/80 border-[#F97316]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={true}
                        readOnly
                        className="w-4 h-4 text-[#F97316]"
                      />
                      <div>
                        <p className="text-xs font-extrabold text-[#111827] uppercase">Pay on Delivery (POD)</p>
                        <p className="text-[11px] text-ink-600 font-medium">Pay cash or card upon doorstep delivery</p>
                      </div>
                    </div>
                    <Truck className="w-5 h-5 text-[#F97316]" />
                  </div>
                </div>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#F97316] hover:bg-[#111827] disabled:bg-ink-400 disabled:cursor-not-allowed text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-[#F97316]/25 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Place Order (POD)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-ink-500 font-semibold pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Guaranteed Official HP Products</span>
              </div>

            </div>
          </div>

        </form>

      </main>

      <Newsletter />
      <Footer />
    </div>
  )
}

