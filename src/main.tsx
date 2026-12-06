import { Component, lazy, StrictMode, Suspense, useEffect, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import '@fontsource-variable/vazirmatn'
import './styles.css'
import HomePage, { Brands } from './home'
import { Shell } from './shell'
import { Skeleton } from './ui'

const Catalog = lazy(() => import('./products').then(module => ({ default: module.CatalogPage })))
const Product = lazy(() => import('./products').then(module => ({ default: module.ProductPage })))
const Favorites = lazy(() => import('./products').then(module => ({ default: module.FavoritesPage })))
const Compare = lazy(() => import('./products').then(module => ({ default: module.ComparePage })))
const NotFound = lazy(() => import('./products').then(module => ({ default: module.NotFound })))
const Cart = lazy(() => import('./orders').then(module => ({ default: module.CartPage })))
const Checkout = lazy(() => import('./orders').then(module => ({ default: module.CheckoutPage })))
const Confirmation = lazy(() => import('./orders').then(module => ({ default: module.ConfirmationPage })))
const Login = lazy(() => import('./info').then(module => ({ default: module.LoginPage })))
const Account = lazy(() => import('./info').then(module => ({ default: module.AccountPage })))
const Orders = lazy(() => import('./info').then(module => ({ default: module.OrdersPage })))
const Track = lazy(() => import('./info').then(module => ({ default: module.TrackPage })))
const Info = lazy(() => import('./info').then(module => ({ default: module.InfoPage })))

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <div className="wrap page empty" role="alert"><h1>بارگذاری فروشگاه کامل نشد</h1><button className="btn primary" onClick={() => window.location.reload()}>تلاش دوباره</button></div> : this.props.children
  }
}
function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = ({
      '/': 'انتخاب تازه برای خرید', '/favorites': 'علاقه‌مندی‌ها', '/compare': 'مقایسه محصولات', '/brands': 'برندها', '/cart': 'سبد خرید',
      '/checkout': 'ثبت سفارش آزمایشی', '/login': 'ورود آزمایشی', '/account': 'حساب من', '/orders': 'تاریخچه سفارش‌ها',
      '/track': 'پیگیری سفارش', '/about': 'درباره ما', '/contact': 'تماس با ما', '/faq': 'پرسش‌های متداول',
    } as Record<string, string>)[pathname]?.concat(' | نوواشاپ') ?? 'نوواشاپ'
  }, [pathname, hash])
  return <Shell><Suspense fallback={<Skeleton/>}><Routes>
    <Route path="/" element={<HomePage/>}/><Route path="/products" element={<Catalog/>}/><Route path="/category/:category" element={<Catalog/>}/>
    <Route path="/search" element={<Catalog/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/favorites" element={<Favorites/>}/>
    <Route path="/compare" element={<Compare/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/>
    <Route path="/confirmation/:code" element={<Confirmation/>}/><Route path="/login" element={<Login/>}/><Route path="/account" element={<Account/>}/>
    <Route path="/orders" element={<Orders/>}/><Route path="/track" element={<Track/>}/><Route path="/about" element={<Info kind="about"/>}/>
    <Route path="/contact" element={<Info kind="contact"/>}/><Route path="/faq" element={<Info kind="faq"/>}/>
    <Route path="/brands" element={<div className="wrap page"><h1>برندهای نوواشاپ</h1><Brands/></div>}/><Route path="*" element={<NotFound/>}/>
  </Routes></Suspense></Shell>
}

createRoot(document.getElementById('root')!).render(<StrictMode><ErrorBoundary><HashRouter><App/></HashRouter></ErrorBoundary></StrictMode>)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js').catch(() => undefined) })
}
