import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUp, ChevronDown, ChevronLeft, CircleHelp, Flame, GitCompare, Grid2X2, Headphones, Heart, Home, MapPin, Menu, PackageCheck, Search, ShieldCheck, ShoppingBag, Sparkles, Tag, Truck, UserRound, X } from 'lucide-react'
import { categories, matches, products, number } from './catalog'
import { useShop, totals } from './store'
import { Brand, cities, Empty, Modal, Price } from './ui'
import { CartLines } from './cart'

const navigation = [
  ['پیشنهادهای ویژه', '/products?sort=discount', Tag],
  ['پرفروش‌ترین‌ها', '/products?sort=popular', Flame],
  ['جدیدترین‌ها', '/products?sort=new', Sparkles],
  ['برندها', '/brands', null],
] as const
const infoLinks = [['درباره ما', '/about'], ['تماس با ما', '/contact'], ['پرسش‌های متداول', '/faq'], ['پیگیری سفارش', '/track'], ['تاریخچه سفارش‌ها', '/orders']] as const

export function Shell({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(0)
  const [cityDialog, setCityDialog] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { city, setCity, lines, cartOpen, drawer, favorites, compare, toast, notify, account } = useShop()
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const suggestions = query.trim() ? products.filter(product => matches(product, query)).slice(0, 5) : []
  useEffect(() => { setMenu(false); setSearchOpen(false); drawer(false) }, [location.key, drawer])
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => notify(''), 2600)
    return () => window.clearTimeout(id)
  }, [toast, notify])
  function search(event: FormEvent) {
    event.preventDefault()
    if (query.trim()) navigate('/search?q=' + encodeURIComponent(query.trim()))
    setSearchOpen(false)
  }
  return <>
    <a className="skip" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>رفتن به محتوا</a>
    <div className="promo"><Link to="/products?sort=discount"><Sparkles size={15}/> جشنواره خرید نووا؛ تخفیف‌های منتخب را کشف کنید <ArrowLeft size={14}/></Link></div>
    <header className="site-header">
      <div className="wrap header-main">
        <button className="icon mobile-menu" onClick={() => setMenu(!menu)} aria-label="منوی سایت" aria-expanded={menu}><Menu size={23}/></button>
        <Brand/>
        <form className="search" role="search" onSubmit={search} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setSearchOpen(false) }} onKeyDown={event => { if (event.key === 'Escape') setSearchOpen(false) }}>
          <button type="submit" className="icon" aria-label="جست‌وجو"><Search size={20}/></button>
          <input type="search" value={query} onFocus={() => setSearchOpen(true)} onChange={event => { setQuery(event.target.value); setSearchOpen(true) }} placeholder="دنبال چه محصولی می‌گردید؟" aria-label="جست‌وجوی محصولات" autoComplete="off"/>
          {searchOpen && query.trim() && <div className="search-results">
            <p>{suggestions.length ? 'پیشنهادهای جست‌وجو' : 'محصولی با این عبارت پیدا نشد.'}</p>
            {suggestions.map(product => <Link key={product.id} to={'/product/' + product.id}><img src={product.images[0]} alt=""/><span>{product.name}</span><ChevronLeft size={15}/></Link>)}
            <button type="submit">همه نتایج جست‌وجو <ArrowLeft size={15}/></button>
          </div>}
        </form>
        <div className="header-actions">
          <Link className="account-link" to={account ? '/account' : '/login'}><UserRound size={20}/><span>{account ? 'حساب من' : 'ورود | ثبت‌نام'}</span></Link>
          <Link className="icon header-heart" to="/favorites" aria-label="علاقه‌مندی‌ها"><Heart size={22}/>{favorites.length > 0 && <i>{number(favorites.length)}</i>}</Link>
          <button className="icon bag" onClick={() => drawer(true)} aria-label="باز کردن سبد خرید"><ShoppingBag size={21}/><i>{number(count)}</i></button>
        </div>
      </div>
      <div className="nav-border"><div className="wrap nav-row">
        <button className="nav-category" onClick={() => setMenu(!menu)} aria-expanded={menu}><Grid2X2 size={17}/> دسته‌بندی کالاها <ChevronDown size={14}/></button>
        <nav aria-label="منوی اصلی">{navigation.map(([label, url, Icon]) => <Link key={url} to={url}>{Icon && <Icon size={16}/>} {label}</Link>)}</nav>
        <button className="city" onClick={() => setCityDialog(true)}><MapPin size={17}/> {city || 'انتخاب شهر'} <ChevronDown size={13}/></button>
      </div></div>
      {menu && <div className="wrap mega-wrap" onKeyDown={event => { if (event.key === 'Escape') setMenu(false) }}><div className="mega">
        <div className="mega-list">{categories.map((category, index) => <button key={category.id} type="button" className={index === active ? 'current' : ''} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>{category.name}<ChevronLeft size={16}/></button>)}<button className="mobile-city" onClick={() => { setMenu(false); setCityDialog(true) }}><MapPin size={16}/> {city || 'انتخاب شهر'}</button></div>
        <div className="mega-detail"><Link to={'/category/' + categories[active].id}>همهٔ {categories[active].name} <ArrowLeft size={16}/></Link>{products.filter(product => product.category === categories[active].id).map(product => <Link to={'/product/' + product.id} key={product.id}>{product.name}</Link>)}</div>
        <button className="icon mega-close" onClick={() => setMenu(false)} aria-label="بستن منو"><X size={20}/></button>
      </div></div>}
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer/>
    <nav className="bottom-nav" aria-label="منوی موبایل">
      <Link to="/"><Home size={21}/>خانه</Link><Link to="/products"><Grid2X2 size={21}/>محصولات</Link>
      <Link to="/favorites"><Heart size={21}/>علاقه‌مندی</Link><Link to="/cart"><ShoppingBag size={21}/>سبد{count > 0 && <i>{number(count)}</i>}</Link>
      <Link to={account ? '/account' : '/login'}><UserRound size={21}/>حساب</Link>
    </nav>
    {compare.length > 0 && !['/compare', '/checkout'].includes(location.pathname) && <Link className="compare-float" to="/compare"><GitCompare size={18}/> مقایسه {number(compare.length)}</Link>}
    {toast && <div className="toast" role="status"><PackageCheck size={19}/> {toast} <button title="بستن پیام" onClick={() => notify('')}><X size={16}/></button></div>}
    {cityDialog && <Modal title="شهر خود را انتخاب کنید" onClose={() => setCityDialog(false)}><div className="city-grid">{cities.map(name => <button key={name} onClick={() => { setCity(name); setCityDialog(false) }}>{name}</button>)}</div></Modal>}
    {cartOpen && <Modal title="سبد خرید" className="cart-drawer" onClose={() => drawer(false)}>
      {lines.length ? <><CartLines/><div className="drawer-total"><span>جمع کالاها</span><Price value={totals(lines, false).subtotal}/></div><Link className="btn primary full" to="/cart">مشاهده سبد خرید</Link></> : <Empty title="سبد خرید خالی است" art="empty-cart"/>}
    </Modal>}
  </>
}

export function Footer() {
  return <footer>
    <div className="wrap benefits">
      {([[Truck, 'ارسال سریع', 'ارسال نمایشی به شهرهای منتخب'], [ShieldCheck, 'اصالت کالا', 'مشخصات شفاف محصولات'], [PackageCheck, 'پیگیری سفارش', 'مشاهده وضعیت سفارش در حساب'], [Headphones, 'راهنمای خرید', 'پاسخ به پرسش‌های متداول']] as const).map(([Icon, title, detail]) =>
        <div key={title}><Icon size={26}/><span><strong>{title}</strong><small>{detail}</small></span></div>
      )}
    </div>
    <div className="footer-base"><div className="wrap footer-grid">
      <div><Brand/><p>از کالای دیجیتال تا لوازم خانه و پوشاک، خرید در یک فروشگاه فارسی را تجربه کنید.</p><span className="demo-label">فروشگاه آزمایشی</span></div>
      <div><h3>دسترسی سریع</h3>{categories.slice(0, 4).map(category => <Link key={category.id} to={'/category/' + category.id}>{category.name}</Link>)}</div>
      <div><h3>خدمات مشتریان</h3>{infoLinks.map(([label, url]) => <Link key={url} to={url}>{label}</Link>)}</div>
      <div><h3>به راهنمایی نیاز دارید؟</h3><Link to="/faq"><CircleHelp size={17}/> راهنمای خرید آزمایشی</Link><button className="top-link" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowUp size={16}/> بازگشت به بالا</button></div>
    </div><div className="wrap footer-bottom"><span>طراحی و توسعه توسط <b dir="ltr">Kooding</b></span><span dir="ltr">NOVASHOP.</span></div></div>
  </footer>
}
