import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronDown, CircleHelp, LogOut, Mail, PackageCheck, Search, ShoppingBag, UserRound } from 'lucide-react'
import { useShop } from './store'
import { Empty, Price } from './ui'

export function LoginPage() {
  const [register, setRegister] = useState(false)
  const [alias, setAlias] = useState('')
  const { setAccount, notify } = useShop()
  const navigate = useNavigate()
  function submit(event: FormEvent) {
    event.preventDefault()
    setAccount(register ? alias.trim() || 'خریدار نمونه' : 'خریدار نمونه')
    notify('حساب آزمایشی فعال شد.')
    navigate('/account')
  }
  return <div className="wrap page"><form className="panel login-panel" onSubmit={submit}><UserRound size={32}/><h1>{register ? 'ثبت‌نام آزمایشی' : 'ورود آزمایشی'}</h1><p>برای استفاده از حساب نمایشی، یک نام مستعار دلخواه انتخاب کنید یا با حساب نمونه وارد شوید.</p>
    {register && <label>نام مستعار<input value={alias} onChange={event => setAlias(event.target.value)} maxLength={24} placeholder="خریدار نووا"/></label>}
    <button className="btn primary full">{register ? 'ساخت حساب آزمایشی' : 'ورود به حساب نمونه'}</button>
    <button className="btn quiet full" type="button" onClick={() => setRegister(!register)}>{register ? 'ورود با حساب نمونه' : 'ساخت حساب نمایشی'}</button>
  </form></div>
}
export function AccountPage() {
  const { account, setAccount, orders } = useShop()
  const navigate = useNavigate()
  return <div className="wrap page"><h1>حساب کاربری</h1>{account ? <div className="panel form-panel account-panel"><h2>سلام، {account}</h2><p>اطلاعات حساب و سفارش‌های آزمایشی در این مرورگر نگهداری می‌شوند.</p>
    <Link to="/orders"><ShoppingBag size={18}/> تاریخچه سفارش‌ها ({orders.length.toLocaleString('fa-IR')})</Link><Link to="/track"><PackageCheck size={18}/> پیگیری سفارش</Link><button className="btn quiet" onClick={() => { setAccount(''); navigate('/login') }}><LogOut size={18}/> خروج از حساب</button></div> :
    <Empty title="به حساب نمایشی وارد شوید" action="/login" label="ورود آزمایشی"/>}</div>
}
export function OrdersPage() {
  const orders = useShop(state => state.orders)
  return <div className="wrap page"><h1>تاریخچه سفارش‌ها</h1>{orders.length ? <div className="panel order-list">{orders.map(order => <article key={order.code}><b dir="ltr">{order.code}</b><span>{new Date(order.date).toLocaleDateString('fa-IR')}</span><span>{order.city}</span><Price value={order.total}/><Link className="btn quiet" to={'/track?code=' + order.code}>پیگیری</Link></article>)}</div> : <Empty title="سفارشی در این مرورگر ثبت نشده است" action="/products" label="شروع خرید آزمایشی"/>}</div>
}
export function TrackPage() {
  const [query, setQuery] = useSearchParams()
  const code = query.get('code') || ''
  const [entry, setEntry] = useState(code)
  const order = useShop(state => state.orders.find(item => item.code === code.toUpperCase()))
  function submit(event: FormEvent) { event.preventDefault(); setQuery({ code: entry.trim().toUpperCase() }) }
  return <div className="wrap page"><h1>پیگیری سفارش</h1><form className="panel form-panel track-panel" onSubmit={submit}><label>شماره سفارش آزمایشی<input type="text" dir="ltr" value={entry} onChange={event => setEntry(event.target.value)} placeholder="NOVA-…" required/></label><button className="btn primary"><Search size={18}/> پیگیری سفارش</button>
    {code && (order ? <div className="track-status"><PackageCheck size={24}/><div><b>ثبت شد</b><p>{order.city} · ارسال {order.method === 'fast' ? 'سریع' : 'عادی'} نمایشی</p><Price value={order.total}/></div></div> : <p role="alert">سفارشی با این شماره در این مرورگر پیدا نشد.</p>)}</form></div>
}
const faq = [
  ['delivery', 'ارسال چگونه انجام می‌شود؟', 'در فروشگاه آزمایشی، شهر مقصد و روش ارسال عادی یا سریع را انتخاب می‌کنید. هزینه و زمان تحویل برای نمایش فرایند خرید محاسبه می‌شوند.'],
  ['payment', 'آیا ثبت سفارش هزینه دارد؟', 'سفارش آزمایشی است و پرداختی انجام نمی‌شود. اطلاعات کارت یا رمز عبور وارد نکنید.'],
  ['discount', 'چگونه کد تخفیف را امتحان کنم؟', 'در سبد خرید کد DEMO10 را وارد کنید. ۱۰ درصد از مبلغ کالاها کم می‌شود.'],
  ['tracking', 'چطور سفارش را پیدا کنم؟', 'شماره سفارش را در صفحه پیگیری وارد کنید. تاریخچه در مرورگری که سفارش در آن ثبت شده قابل مشاهده است.'],
  ['saved', 'علاقه‌مندی‌ها کجا ذخیره می‌شوند؟', 'با انتخاب دکمهٔ قلب، محصول به فهرست علاقه‌مندی‌های همین مرورگر اضافه می‌شود.'],
]
export function InfoPage({ kind }: { kind: 'about' | 'contact' | 'faq' }) {
  const { hash } = useLocation()
  useEffect(() => {
    if (kind === 'faq' && hash === '#shipping') document.getElementById('shipping')?.scrollIntoView({ block: 'center' })
  }, [kind, hash])
  return <div className="wrap page">
    {kind === 'about' && <article className="panel form-panel prose-page"><ShoppingBag size={32}/><h1>درباره نوواشاپ</h1><p>نوواشاپ نمونه‌کار فروشگاه اینترنتی فارسی مجموعهٔ Kooding است. تجربهٔ مشاهده، مقایسه و انتخاب کالاها از طراحی صفحهٔ اول تا ثبت سفارش آزمایشی ادامه پیدا می‌کند.</p><p>کاتالوگ شامل موبایل، کامپیوتر، لوازم دیجیتال، تجهیزات گیمینگ، لوازم خانه و پوشاک است. نام‌ها، قیمت‌ها، موجودی و نظر مشتریان برای نمایش امکانات فروشگاه ساخته شده‌اند.</p><Link className="btn primary" to="/products">مشاهده کاتالوگ</Link></article>}
    {kind === 'contact' && <article className="panel form-panel prose-page"><Mail size={32}/><h1>تماس با ما</h1><p>نوواشاپ یک نمونه‌کار تعاملی است. برای پرسش‌های مربوط به سفارش و سبد خرید، راهنمای فروشگاه را ببینید.</p><div className="detail-actions"><Link className="btn primary" to="/faq">راهنمای خرید</Link><Link className="btn quiet" to="/track">پیگیری سفارش</Link></div></article>}
    {kind === 'faq' && <article className="panel form-panel prose-page"><CircleHelp size={32}/><h1>پرسش‌های متداول</h1>{faq.map(([id, title, content]) => <details key={id} id={id === 'delivery' ? 'shipping' : id} open={id === 'delivery' && hash === '#shipping' ? true : undefined}><summary>{title}<ChevronDown size={18}/></summary><p>{content}</p></details>)}</article>}
  </div>
}
