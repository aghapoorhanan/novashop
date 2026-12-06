import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, GitCompare, Plus, ShoppingBag, Star, X } from 'lucide-react'
import { asset, findProduct, number, type Product } from './catalog'
import { useShop } from './store'

export function Brand() {
  return <Link className="brand" to="/" aria-label="نوواشاپ، خانه">
    <img src={asset('mark.svg')} alt="" width="44" height="44"/>
    <span><strong>نوواشاپ</strong><small>NOVASHOP.</small></span>
  </Link>
}
export function Price({ value }: { value: number }) {
  return <span className="price"><b>{number(value)}</b> <small>تومان</small></span>
}
export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const liked = useShop(state => state.favorites.includes(product.id))
  const comparing = useShop(state => state.compare.includes(product.id))
  const favorite = useShop(state => state.favorite)
  const toggleCompare = useShop(state => state.toggleCompare)
  const add = useShop(state => state.add)
  return <article className={'product-card' + (compact ? ' compact' : '')}>
    <div className="product-media">
      <Link to={'/product/' + product.id}><img loading="lazy" decoding="async" src={product.images[0]} alt={product.name} width="320" height="320"/></Link>
      {product.discount > 0 && <span className="discount">{number(product.discount)}٪</span>}
      <div className="card-actions">
        <button className={liked ? 'selected' : ''} type="button" aria-label="علاقه‌مندی" aria-pressed={liked} onClick={() => favorite(product.id)}><Heart size={17} fill={liked ? 'currentColor' : 'none'}/></button>
        <button className={comparing ? 'selected' : ''} type="button" aria-label="مقایسه" aria-pressed={comparing} onClick={() => toggleCompare(product.id)}><GitCompare size={16}/></button>
      </div>
    </div>
    <div className="product-info">
      <div className="product-meta"><span dir="ltr">{product.brand}</span><span><Star size={13} fill="currentColor"/>{number(product.rating)}</span></div>
      <Link className="product-name" to={'/product/' + product.id}>{product.name}</Link>
      <div className="product-buy"><div>{product.discount > 0 && <del>{number(product.oldPrice)}</del>}<Price value={product.price}/></div>
      <button className="add icon" type="button" aria-label={'افزودن ' + product.name + ' به سبد'} disabled={!product.stock} onClick={() => add({ id: product.id, color: product.colors[0], model: product.models[0] })}><Plus size={19}/></button></div>
    </div>
  </article>
}
export function ProductGrid({ products: list }: { products: Product[] }) {
  return <div className="product-grid">{list.map(product => <ProductCard key={product.id} product={product}/>)}</div>
}
export function SectionTitle({ title, link, icon }: { title: string; link?: string; icon?: ReactNode }) {
  return <div className="section-title"><h2>{icon}{title}</h2>{link && <Link to={link}>مشاهده همه <ArrowLeft size={16}/></Link>}</div>
}
export function Empty({ title, detail, action = '/products', label = 'مشاهده محصولات', art }: { title: string; detail?: string; action?: string; label?: string; art?: string }) {
  return <div className="empty">
    {art ? <img src={asset('media/' + art + '.webp')} alt="" width="144" height="144"/> : <ShoppingBag size={40}/>}
    <h2>{title}</h2>{detail && <p>{detail}</p>}<Link className="btn primary" to={action}>{label}</Link>
  </div>
}
export function Modal({ title, onClose, children, className = '' }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <dialog ref={ref} className={'modal ' + className} aria-label={title} onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose() } }}>
    <div className="dialog-head"><h2>{title}</h2><button className="icon" aria-label="بستن" onClick={onClose}><X size={21}/></button></div>{children}
  </dialog>
}
export const cities = ['تهران', 'کرج', 'اصفهان', 'مشهد', 'شیراز', 'تبریز', 'رشت', 'اهواز']
export function ProductStrip({ ids, compact }: { ids: number[]; compact?: boolean }) {
  return <div className="product-strip">{ids.map(id => <ProductCard key={id} product={findProduct(id)} compact={compact}/>)}</div>
}
export function Skeleton() {
  return <div className="wrap page skeleton-page" role="status" aria-label="در حال بارگذاری"><div/>{Array.from({ length: 5 }, (_, id) => <span key={id}/>)}</div>
}
