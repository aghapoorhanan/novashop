import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'framer-motion'
import { ArrowLeft, BadgePercent, ChevronLeft, ChevronRight, Flame, PackageCheck, Sparkles, Star, Tag, Truck, Zap } from 'lucide-react'
import { asset, brands, categories, deals, number, photo, products } from './catalog'
import { useShop } from './store'
import { ProductStrip, SectionTitle } from './ui'

const motionFeatures = () => import('./motion-features').then(module => module.default)

const hero = [
  ['جشنواره کالای دیجیتال', 'صدای خوب،', 'انتخاب بهتر.', 'هدفون، گجت و لوازم جانبی برای هر روز؛ با قیمت‌های جشنواره‌ای.', 'مشاهده پیشنهادها', '/category/accessories', 'hero'],
  ['تخفیف تجهیزات گیمینگ', 'بازی رو', 'جدی بگیر.', 'تجهیزات گیمینگ برای یک ستاپ کامل، از کنترلر تا کیبورد.', 'خرید تجهیزات گیمینگ', '/category/gaming', 'campaign-1'],
  ['فروش ویژه لوازم خانگی', 'خانه‌ای برای', 'زندگی بهتر.', 'از اولین قهوهٔ صبح تا آخرین کار شب، وسایل کاربردی برای خانه.', 'لوازم خانه و آشپزخانه', '/category/home', 'campaign-2'],
  ['معرفی محصولات جدید', 'تازه‌های نووا،', 'همین حالا.', 'جدیدترین محصولات از دسته‌های مختلف را ببینید.', 'مشاهده تازه‌ها', '/products?sort=new', 'campaign-3'],
]
const shortcuts = [
  [BadgePercent, 'تخفیف‌ها', '/products?sort=discount', 'peach'], [Truck, 'ارسال سریع', '/faq#shipping', 'blue'],
  [Sparkles, 'محصولات جدید', '/products?sort=new', 'lilac'], [Flame, 'پرفروش‌ترین‌ها', '/products?sort=popular', 'pink'],
  [Tag, 'خرید اقتصادی', '/products?sort=price-asc', 'mint'], [Star, 'برندهای محبوب', '/brands', 'sand'],
] as const
const promos = [
  ['فورج؛ مخصوص بازی', 'کنترل بازی دست شماست', 'campaign-1', '/category/gaming'],
  ['لوازم خانه', 'قهوهٔ کافه، در خانه', 'campaign-2', '/category/home'],
  ['کالای دیجیتال', 'تازه‌های دنیای فناوری', 'campaign-3', '/category/mobile'],
  ['پوشاک و اکسسوری', 'همراه هر روزت', 'campaign-4', '/category/style'],
  ['لپ‌تاپ و کامپیوتر', 'میز کار خودتان را بسازید', 'banner-5', '/category/computer'],
  ['هدفون و اسپیکر', 'موسیقی را همراهت ببر', 'banner-6', '/category/accessories'],
  ['آشپزخانه', 'برای صبح‌های دلچسب', 'banner-7', '/category/home'],
  ['ورزش و استایل', 'آمادهٔ حرکت', 'banner-8', '/category/style'],
]
function Hero() {
  const [index, setIndex] = useState(0)
  const [pause, setPause] = useState(false)
  const [playing, setPlaying] = useState(true)
  const reduce = useReducedMotion()
  const [tag, title, accent, description, label, link, file] = hero[index]
  useEffect(() => {
    if (pause || !playing || reduce) return
    const id = window.setInterval(() => setIndex(current => (current + 1) % hero.length), 7000)
    return () => clearInterval(id)
  }, [pause, playing, reduce])
  return <section className={'hero slide-' + index} aria-label="جشنواره‌ها" onPointerEnter={() => setPause(true)} onPointerLeave={() => setPause(false)} onFocus={() => setPause(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPause(false) }}>
    <LazyMotion features={motionFeatures}><AnimatePresence initial={false}>
      <m.picture className="hero-art" key={file} initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0 }} transition={{ duration: reduce ? 0 : .35 }}>
        <source media="(max-width: 650px)" srcSet={asset('media/' + file + '-mobile.webp')}/>
        <img src={asset('media/' + file + '.webp')} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} width="1600" height="760"/>
      </m.picture>
    </AnimatePresence></LazyMotion>
    <div className="hero-shade"/>
    <div className="hero-content">
      <span className="hero-tag"><Zap size={15}/> {tag}</span>
      <h1>{title} <em>{accent}</em></h1>
      <p>{description}</p>
      <Link className="btn primary hero-button" to={link}>{label}<ArrowLeft size={18}/></Link>
    </div>
    <div className="hero-control">
      <button className="hero-arrow" aria-label="بنر قبل" onClick={() => setIndex((index + hero.length - 1) % hero.length)}><ChevronRight size={20}/></button>
      <button className="hero-arrow" aria-label="بنر بعد" onClick={() => setIndex((index + 1) % hero.length)}><ChevronLeft size={20}/></button>
    </div>
    <div className="dots">{hero.map((slide, id) => <button key={slide[0]} className={index === id ? 'active' : ''} aria-label={slide[0]} aria-pressed={index === id} onClick={() => setIndex(id)}/>)}{!reduce && <button className="pause" aria-label={playing ? 'توقف اسلایدر' : 'پخش اسلایدر'} onClick={() => setPlaying(!playing)}>{playing ? 'Ⅱ' : '▶'}</button>}</div>
  </section>
}

function Countdown() {
  const [end] = useState(() => {
    try {
      const current = Number(localStorage.getItem('nova-offer-end'))
      if (current > 0) return current
      const next = Date.now() + 8.5 * 3600000
      localStorage.setItem('nova-offer-end', String(next))
      return next
    } catch { return Date.now() + 8.5 * 3600000 }
  })
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.floor((end - Date.now()) / 1000)))
  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(Math.max(0, Math.floor((end - Date.now()) / 1000))), 1000)
    return () => clearInterval(timer)
  }, [end])
  const parts = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60]
  return remaining > 0 ? <div className="countdown" dir="ltr" aria-label="زمان باقی‌مانده تا پایان شمارش معکوس">{parts.map((part, index) => <span key={index}>{part.toLocaleString('fa-IR', { minimumIntegerDigits: 2 })}</span>)}</div> : <span className="sale-ended">شمارش معکوس پایان یافت</span>
}
function FlashSale() {
  const carousel = useRef<HTMLDivElement>(null)
  function move(direction: number) {
    carousel.current?.querySelector('.product-strip')?.scrollBy({ left: 210 * direction, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <section className="flash" aria-label="پیشنهادهای شگفت‌انگیز">
    <div className="flash-intro"><span className="flash-icon"><Zap size={26} fill="currentColor"/></span><h2>پیشنهادهای <br/>شگفت‌انگیز</h2><Countdown/><Link to="/products?sort=discount">مشاهده همه <ChevronLeft size={15}/></Link></div>
    <div className="flash-carousel" ref={carousel}><ProductStrip ids={deals.map(product => product.id)} compact/>
      <div className="flash-controls"><button className="icon" onClick={() => move(1)} aria-label="محصولات قبل"><ChevronRight size={16}/></button><button className="icon" onClick={() => move(-1)} aria-label="محصولات بعد"><ChevronLeft size={16}/></button></div>
    </div>
  </section>
}
function Banners({ from, to }: { from: number; to: number }) {
  return <div className={'banners banners-' + (to - from)}>{promos.slice(from, to).map(([tag, title, image, url], index) => <Link className={'mini-banner banner-tone-' + ((from + index) % 4)} key={title} to={url}>
    <img src={asset('media/' + image + '.webp')} alt="" loading="lazy" width="640" height="380"/>
    <div><small>{tag}</small><strong>{title}</strong><span>مشاهده محصولات <ArrowLeft size={14}/></span></div>
  </Link>)}</div>
}
export function Brands() {
  return <div className="brands">{brands.map(brand => <Link to={'/products?brand=' + brand} key={brand} dir="ltr">{brand}<span>.</span></Link>)}</div>
}
function Deferred({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const target = box.current
    if (!target || !('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { rootMargin: '360px 0px' })
    observer.observe(target)
    const fallback = window.setTimeout(() => setVisible(true), 2800)
    function revealOnTab(event: KeyboardEvent) {
      if (event.key === 'Tab') setVisible(true)
    }
    window.addEventListener('keydown', revealOnTab)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
      window.removeEventListener('keydown', revealOnTab)
    }
  }, [])
  return <div ref={box} className={visible ? undefined : 'deferred'}>{visible && children}</div>
}

export default function HomePage() {
  const recent = useShop(state => state.recent)
  return <div className="wrap home-page">
    <Hero/>
    <nav className="shortcuts" aria-label="میانبرهای فروشگاه">{shortcuts.map(([Icon, title, url, color]) => <Link key={title} to={url}><span className={color}><Icon size={25} strokeWidth={1.8}/></span><b>{title}</b></Link>)}</nav>
    <FlashSale/>
    <Deferred><section className="home-section"><SectionTitle title="خرید بر اساس دسته‌بندی" link="/products"/>
      <div className="categories">{categories.map(category => <Link key={category.id} to={'/category/' + category.id}><span style={{ backgroundColor: category.color }}><img src={photo(category.image)} alt="" loading="lazy" width="180" height="180"/></span><b>{category.name}</b></Link>)}</div>
    </section></Deferred>
    <Deferred><Banners from={0} to={2}/></Deferred>
    <Deferred><section className="home-section"><SectionTitle title="پرفروش‌ترین‌ها" icon={<Flame size={24}/>} link="/products?sort=popular"/><ProductStrip ids={[13, 16, 25, 1, 31, 20, 7]}/></section></Deferred>
    <Deferred><Banners from={2} to={6}/></Deferred>
    <Deferred><section className="home-section"><SectionTitle title="تازه‌رسیده‌ها" icon={<Sparkles size={23}/>} link="/products?sort=new"/><ProductStrip ids={products.slice(-7).reverse().map(product => product.id)}/></section></Deferred>
    <Deferred><section className="home-section"><SectionTitle title="پیشنهاد خرید نووا" icon={<PackageCheck size={22}/>} link="/products?sort=price-asc"/><ProductStrip ids={[15, 17, 18, 19, 26, 28, 32]}/></section></Deferred>
    <Deferred><Banners from={6} to={8}/></Deferred>
    <Deferred><section className="home-section"><SectionTitle title="گیمینگ" link="/category/gaming"/><ProductStrip ids={[19, 20, 21, 22, 23, 24]}/></section></Deferred>
    <Deferred><section className="home-section"><SectionTitle title="دنیای دیجیتال" link="/category/accessories"/><ProductStrip ids={[1, 4, 7, 11, 13, 14]}/></section></Deferred>
    {recent.length > 0 && <section className="home-section"><SectionTitle title="بازدیدهای اخیر"/><ProductStrip ids={recent}/></section>}
    <Deferred><section className="home-section brand-section"><SectionTitle title="برندهای محبوب" link="/brands"/><Brands/></section></Deferred>
  </div>
}
