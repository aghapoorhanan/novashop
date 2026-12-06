import { useEffect, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { ChevronLeft, GitCompare, Heart, ShieldCheck, ShoppingBag, SlidersHorizontal, Star, Truck, X, ZoomIn } from 'lucide-react'
import { brands, categories, colors, findProduct, matches, number, products, type Color } from './catalog'
import { useShop } from './store'
import { Empty, Modal, Price, ProductGrid, ProductStrip, SectionTitle } from './ui'

const options = [['relevance', 'پیشنهادی'], ['popular', 'پرفروش‌ترین'], ['new', 'جدیدترین'], ['discount', 'بیشترین تخفیف'], ['price-asc', 'ارزان‌ترین'], ['price-desc', 'گران‌ترین']]
export function Crumbs({ children }: { children: React.ReactNode }) { return <nav className="crumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><ChevronLeft size={14}/>{children}</nav> }
export function CatalogPage() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const [filters, setFilters] = useState(false)
  const { pathname } = useLocation()
  const currentCategory = categories.find(item => item.id === category)
  const search = pathname === '/search'
  const query = search ? params.get('q') || '' : ''
  const activeBrand = params.get('brand') || ''
  const activeColor = params.get('color') || ''
  const selectedCategory = currentCategory?.id || params.get('category') || ''
  const price = params.get('max') || ''
  const sort = params.get('sort') || (search ? 'relevance' : 'popular')
  const inStock = params.get('stock') === '1'
  const update = (key: string, value: string) => setParams(current => { const next = new URLSearchParams(current); if (value) next.set(key, value); else next.delete(key); return next }, { replace: true })
  const results = products.filter(product => (!selectedCategory || product.category === selectedCategory) && (!activeBrand || product.brand === activeBrand) &&
    (!activeColor || product.colors.includes(activeColor as Color)) && (!price || product.price <= Number(price)) && (!inStock || product.stock > 0) && matches(product, query))
  results.sort((a, b) => ({
    popular: b.rating - a.rating, new: b.id - a.id, discount: b.discount - a.discount,
    'price-asc': a.price - b.price, 'price-desc': b.price - a.price, relevance: 0,
  })[sort] || 0)
  const title = search ? (query ? 'نتایج جست‌وجو برای «' + query + '»' : 'نتایج جست‌وجو') : currentCategory?.name || 'همه محصولات'
  useEffect(() => { document.title = title + ' | نوواشاپ' }, [title])
  if (category && !currentCategory) return <NotFound/>
  const reset = () => setParams(query ? { q: query } : {})
  const filterForm = <div className="filter-fields">
    {!currentCategory && <label>دسته‌بندی<select value={selectedCategory} onChange={event => update('category', event.target.value)}><option value="">همه دسته‌ها</option>{categories.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>}
    <label>برند<select value={activeBrand} onChange={event => update('brand', event.target.value)}><option value="">همه برندها</option>{brands.map(brand => <option key={brand}>{brand}</option>)}</select></label>
    <label>رنگ<select value={activeColor} onChange={event => update('color', event.target.value)}><option value="">همه رنگ‌ها</option>{Object.entries(colors).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}</select></label>
    <label>حداکثر قیمت (تومان)<select value={price} onChange={event => update('max', event.target.value)}><option value="">هر میزان</option>{[1000000, 3000000, 5000000, 10000000, 20000000, 50000000].map(value => <option key={value} value={value}>{number(value)}</option>)}</select></label>
    <label className="checkbox"><input type="checkbox" checked={inStock} onChange={event => update('stock', event.target.checked ? '1' : '')}/> فقط کالاهای موجود</label>
    <button className="btn quiet" onClick={reset}>پاک کردن فیلترها</button>
  </div>
  return <div className="wrap page">
    <Crumbs>{title}</Crumbs><h1>{title}</h1>
    <div className="catalog-layout">
      <aside className="panel sidebar"><h2><SlidersHorizontal size={19}/> فیلترها</h2>{filterForm}</aside>
      <section><div className="catalog-toolbar panel"><button className="btn quiet mobile-filter" onClick={() => setFilters(true)}><SlidersHorizontal size={17}/> فیلترها</button><label>مرتب‌سازی <select value={sort} onChange={event => update('sort', event.target.value)}>{options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label><span>{number(results.length)} محصول</span></div>
      {results.length ? <ProductGrid products={results}/> : <div className="empty"><h2>محصولی پیدا نشد</h2><p>عبارت جست‌وجو یا فیلترها را تغییر دهید.</p><button className="btn quiet" onClick={reset}>پاک کردن فیلترها</button></div>}</section>
    </div>
    {filters && <Modal title="فیلتر محصولات" onClose={() => setFilters(false)}>{filterForm}<button className="btn primary full" onClick={() => setFilters(false)}>نمایش {number(results.length)} محصول</button></Modal>}
  </div>
}
export function ProductPage() {
  const { id } = useParams()
  const product = /^[0-9]+$/.test(id || '') ? findProduct(Number(id)) : undefined
  return product ? <ProductDetail key={product.id} id={product.id}/> : <NotFound/>
}
function ProductDetail({ id }: { id: number }) {
  const product = findProduct(id)
  const category = categories.find(item => item.id === product.category)!
  const [image, setImage] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [color, setColor] = useState(product.colors[0])
  const [model, setModel] = useState(product.models[0])
  const { add, compare, toggleCompare, favorites, favorite, view, recent } = useShop()
  useEffect(() => { view(id); document.title = product.name + ' | نوواشاپ' }, [view, id, product.name])
  const purchase = <button className="btn primary full" disabled={!product.stock} onClick={() => add({ id, color, model })}><ShoppingBag size={19}/> {product.stock ? 'افزودن به سبد خرید' : 'ناموجود'}</button>
  return <div className="wrap page">
    <Crumbs><Link to={'/category/' + category.id}>{category.name}</Link><ChevronLeft size={14}/><span>{product.name}</span></Crumbs>
    <div className="panel detail-grid">
      <div className="gallery">
        <button className="gallery-main" onClick={() => setZoom(true)} aria-label="بزرگ‌نمایی تصویر محصول"><img src={product.images[image]} alt={product.name} width="530" height="530"/><ZoomIn size={23}/></button>
        {product.images.length > 1 && <div className="thumbnails">{product.images.map((src, index) => <button key={src} className={index === image ? 'active' : ''} aria-label={'تصویر ' + number(index + 1)} aria-pressed={image === index} onClick={() => setImage(index)}><img src={src} alt=""/></button>)}</div>}
      </div>
      <section className="detail-info"><h1>{product.name}</h1><p className="product-en" dir="ltr">{product.en}</p><p className="rating"><Star size={16} fill="currentColor"/> {number(product.rating)} <a href="#reviews" onClick={event => { event.preventDefault(); document.getElementById("reviews")?.scrollIntoView() }}>({number(product.reviews.length)} نظر آزمایشی)</a></p>
        <p>{product.description}</p>
        <fieldset><legend>رنگ انتخابی · {colors[color][0]}</legend><div className="swatches">{product.colors.map(option => <button key={option} title={colors[option][0]} aria-label={colors[option][0]} aria-pressed={color === option} className={color === option ? 'active' : ''} onClick={() => setColor(option)}><i style={{ backgroundColor: colors[option][1] }}/></button>)}</div></fieldset>
        <label className="model">مدل<select value={model} onChange={event => setModel(event.target.value)}>{product.models.map(option => <option key={option}>{option}</option>)}</select></label>
        <div className="detail-actions"><button className="btn quiet" aria-pressed={favorites.includes(id)} onClick={() => favorite(id)}><Heart size={17} fill={favorites.includes(id) ? 'currentColor' : 'none'}/> علاقه‌مندی</button><button className="btn quiet" aria-pressed={compare.includes(id)} onClick={() => toggleCompare(id)}><GitCompare size={17}/> مقایسه</button></div>
      </section>
      <aside className="buy-box"><h2>فروشنده نوواشاپ</h2><p>{product.stock ? number(product.stock) + ' عدد موجود' : 'در حال حاضر ناموجود'}</p><p><Truck size={18}/> ارسال آزمایشی</p><p><ShieldCheck size={18}/> مشخصات و قیمت نمایشی</p>
        {product.discount > 0 && <div className="detail-discount"><del>{number(product.oldPrice)}</del> <b>{number(product.discount)}٪</b></div>}
        <Price value={product.price}/>{purchase}
      </aside>
    </div>
    <section className="panel details-section"><h2>مشخصات فنی</h2><dl>{[['برند', product.brand], ['مدل', product.en], ['ویژگی شاخص', product.feature], ['رنگ‌ها', product.colors.map(option => colors[option][0]).join('، ')], ['مدل‌های قابل انتخاب', product.models.join('، ')]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
    <section id="reviews" className="panel details-section"><h2>نظر خریداران</h2><div className="reviews">{product.reviews.map(review => <article key={review.author}><b>{review.author}</b><span className="rating"><Star size={15} fill="currentColor"/> {number(review.rating)}</span><p>{review.text}</p></article>)}</div></section>
    <section className="home-section"><SectionTitle title="محصولات مرتبط" link={'/category/' + category.id}/><ProductStrip ids={products.filter(item => item.category === product.category && item.id !== id).map(item => item.id)}/></section>
    {recent.some(item => item !== id) && <section className="home-section"><SectionTitle title="بازدیدهای اخیر"/><ProductStrip ids={recent.filter(item => item !== id)}/></section>}
    <div className="sticky-buy"><Price value={product.price}/>{purchase}</div>
    {zoom && <Modal title={product.name} onClose={() => setZoom(false)} className="zoom"><img src={product.images[image]} alt={product.name}/>{product.images.length > 1 && <button className="btn quiet" onClick={() => setImage((image + 1) % product.images.length)}>تصویر بعدی</button>}</Modal>}
  </div>
}
export function FavoritesPage() {
  const favorites = useShop(state => state.favorites)
  return <div className="wrap page"><Crumbs>علاقه‌مندی‌ها</Crumbs><h1>علاقه‌مندی‌ها</h1>{favorites.length ? <ProductGrid products={favorites.map(findProduct).filter(Boolean)}/> : <Empty title="هنوز محصولی ذخیره نشده است" detail="برای ذخیرهٔ یک محصول، دکمهٔ قلب کنار آن را بزنید." art="empty-heart"/>}</div>
}
export function ComparePage() {
  const { compare, toggleCompare } = useShop()
  const list = compare.map(findProduct).filter(Boolean)
  const rows = [
    ['قیمت', (item: typeof list[number]) => <Price value={item.price}/>],
    ['برند', (item: typeof list[number]) => item.brand],
    ['امتیاز', (item: typeof list[number]) => number(item.rating)],
    ['موجودی', (item: typeof list[number]) => number(item.stock)],
    ['رنگ‌ها', (item: typeof list[number]) => item.colors.map(option => colors[option][0]).join('، ')],
    ['ویژگی شاخص', (item: typeof list[number]) => item.feature],
  ] as const
  return <div className="wrap page"><Crumbs>مقایسه محصولات</Crumbs><h1>مقایسه محصولات</h1>{list.length ?
    <div className="panel compare-table"><table><thead><tr><th>مشخصات</th>{list.map(item => <th key={item.id}><button className="icon" onClick={() => toggleCompare(item.id)} aria-label={'حذف ' + item.name}><X size={18}/></button><Link to={'/product/' + item.id}><img src={item.images[0]} alt=""/>{item.name}</Link></th>)}</tr></thead><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{list.map(item => <td key={item.id}>{value(item)}</td>)}</tr>)}</tbody></table></div> :
    <Empty title="محصولی برای مقایسه انتخاب نشده" detail="از کارت محصولات تا چهار کالا را به مقایسه اضافه کنید."/>}</div>
}
export function NotFound() {
  return <div className="wrap page"><div className="error-number">۴۰۴</div><Empty title="صفحه پیدا نشد" detail="ممکن است نشانی تغییر کرده باشد." action="/" label="بازگشت به خانه"/></div>
}
