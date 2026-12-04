import React, { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ScrollToTop } from './components/common/ScrollToTop'
import { RouteFavicon } from './components/common/RouteFavicon'
import { RouteMeta } from './components/common/RouteMeta'

// Route-level code splitting: each page is downloaded only when it is visited.
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })))
const Shop = lazy(() => import('./pages/Shop').then((m) => ({ default: m.Shop })))
const CategoriesPage = lazy(() => import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })))
const CategoryDetail = lazy(() => import('./pages/CategoryDetail').then((m) => ({ default: m.CategoryDetail })))
const Solutions = lazy(() => import('./pages/Solutions').then((m) => ({ default: m.Solutions })))
const AboutUs = lazy(() => import('./pages/AboutUs').then((m) => ({ default: m.AboutUs })))
const SupportPage = lazy(() => import('./pages/SupportPage').then((m) => ({ default: m.SupportPage })))
const ContactUs = lazy(() => import('./pages/ContactUs').then((m) => ({ default: m.ContactUs })))
const SearchResults = lazy(() => import('./pages/SearchResults').then((m) => ({ default: m.SearchResults })))
const ProductDetails = lazy(() => import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetails })))
const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })))
const Register = lazy(() => import('./pages/Register').then((m) => ({ default: m.Register })))
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess').then((m) => ({ default: m.OrderSuccess })))
const MyOrders = lazy(() => import('./pages/MyOrders').then((m) => ({ default: m.MyOrders })))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy })))
const TermsConditions = lazy(() => import('./pages/TermsConditions').then((m) => ({ default: m.TermsConditions })))
const ReturnPolicy = lazy(() => import('./pages/ReturnPolicy').then((m) => ({ default: m.ReturnPolicy })))
const BuyersGuide = lazy(() => import('./pages/BuyersGuide').then((m) => ({ default: m.BuyersGuide })))
const Blog = lazy(() => import('./pages/Blog').then((m) => ({ default: m.Blog })))
const BlogDetail = lazy(() => import('./pages/BlogDetail').then((m) => ({ default: m.BlogDetail })))
const EasyStepByStepSetupGuide = lazy(() => import('./pages/EasyStepByStepSetupGuide').then((m) => ({ default: m.EasyStepByStepSetupGuide })))
const FindBrand = lazy(() => import('./pages/FindBrand').then((m) => ({ default: m.FindBrand })))
const FindPrinter = lazy(() => import('./pages/FindPrinter').then((m) => ({ default: m.FindPrinter })))
const SetUpYourPrinter = lazy(() => import('./pages/SetUpYourPrinter').then((m) => ({ default: m.SetUpYourPrinter })))
const PrinterSetupError = lazy(() => import('./pages/PrinterSetupError').then((m) => ({ default: m.PrinterSetupError })))

// Keeps the viewport filled while a page chunk loads (no flash, no layout shift).
const PageFallback = <div className="min-h-screen" aria-busy="true" />

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <RouteFavicon />
        <RouteMeta />
        <Suspense fallback={PageFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:categoryId" element={<CategoryDetail />} />
          <Route path="/category/:categoryId" element={<CategoryDetail />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/easy-step-by-step-setup-guide" element={<EasyStepByStepSetupGuide />} />
          <Route path="/find-brand" element={<FindBrand />} />
          <Route path="/find-printer" element={<FindPrinter />} />
          <Route path="/set-up-your-printer" element={<SetUpYourPrinter />} />
          <Route path="/printer-setup-error" element={<PrinterSetupError />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Checkout />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsConditions />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/buyers-guide" element={<BuyersGuide />} />
          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </Router>
    </CartProvider>
  )
}
