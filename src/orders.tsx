import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BadgePercent, CheckCircle2 } from 'lucide-react'
import { findProduct } from './catalog'
import { totals, useShop } from './store'
import { cities, Empty, Price } from './ui'

import { CartLines } from './cart'

function Summary({ method, children }: { method?: string; children?: React.ReactNode }) {
  const { lines, coupon } = useShop()
  const { subtotal, discount, delivery, total } = totals(lines, coupon, method)
  const saved = lines.reduce((sum, line) => {
    const product = findProduct(line.id)
    return sum + (product ? product.oldPrice - product.price : 0) * line.quantity
  }, 0)
  return <aside className="panel order-summary"><h2>خلاصه سفارش</h2>
    <div><span>جمع کالاها</span><Price value={subtotal}/></div>
    {saved > 0 && <div><span>صرفه‌جویی از قیمت اولیه</span><Price value={saved}/></div>}
    {discount > 0 && <div><span>تخفیف کد</span><Price value={discount}/></div>}
    <div><span>هزینه ارسال</span>{delivery ? <Price value={delivery}/> : <b>رایگان</b>}</div>
    <div className="summary-total"><b>مبلغ نهایی</b><Price value={total}/></div>{children}
  </aside>
}
function Coupon() {
  const { useCoupon, coupon } = useShop()
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  function apply(event: FormEvent) { event.preventDefault(); setError(!useCoupon(code)) }
  return <form className="coupon" onSubmit={apply}><label htmlFor="coupon"><BadgePercent size={18}/> کد تخفیف نمایشی <b dir="ltr">DEMO10</b></label><div><input id="coupon" dir="ltr" value={code} onChange={event => { setCode(event.target.value); setError(false) }} placeholder="DEMO10" required/><button className="btn quiet">اعمال کد</button></div>{error && <p role="alert">کد تخفیف معتبر نیست.</p>}{coupon && <p className="success-text">تخفیف ۱۰ درصدی فعال است.</p>}</form>
}
export function CartPage() {
  const lines = useShop(state => state.lines)
  return <div className="wrap page"><h1>سبد خرید</h1>{lines.length ? <div className="checkout-grid"><div className="panel cart-panel"><CartLines/><Coupon/></div><Summary><Link className="btn primary full" to="/checkout">ادامه و ثبت سفارش</Link></Summary></div> : <Empty title="سبد خرید خالی است" detail="محصولات دلخواه را به سبد اضافه کنید." art="empty-cart"/>}</div>
}
export function CheckoutPage() {
  const { lines, city, place } = useShop()
  const [deliveryCity, setDeliveryCity] = useState(city)
  const [method, setMethod] = useState('standard')
  const navigate = useNavigate()
  function submit(event: FormEvent) {
    event.preventDefault()
    const order = place(deliveryCity, method)
    if (order) navigate('/confirmation/' + order.code, { replace: true })
  }
  return <div className="wrap page"><h1>ثبت سفارش آزمایشی</h1>{lines.length ? <form className="checkout-grid" onSubmit={submit}>
    <section className="panel form-panel"><h2>روش ارسال</h2><label>شهر مقصد<select value={deliveryCity} onChange={event => setDeliveryCity(event.target.value)} required><option value="">انتخاب شهر</option>{cities.map(item => <option key={item}>{item}</option>)}</select></label>
    <fieldset><legend>زمان تحویل نمایشی</legend><label className="checkbox"><input type="radio" name="delivery" checked={method === 'standard'} onChange={() => setMethod('standard')}/> عادی، ۲ تا ۴ روز کاری</label><label className="checkbox"><input type="radio" name="delivery" checked={method === 'fast'} onChange={() => setMethod('fast')}/> سریع، یک روز کاری</label></fieldset>
    <h2>پرداخت آزمایشی</h2><p>برای ثبت سفارش، انتخاب شهر و روش ارسال کافی است. سفارش در همین مرورگر ذخیره می‌شود.</p></section>
    <Summary method={method}><button className="btn primary full" type="submit">ثبت سفارش آزمایشی</button></Summary></form> : <Empty title="سبد خرید خالی است" art="empty-cart"/>}</div>
}
export function ConfirmationPage() {
  const { code } = useParams()
  const order = useShop(state => state.orders.find(item => item.code === code))
  return <div className="wrap page"><section className="panel confirmation">
    {order ? <><CheckCircle2 size={55}/><h1>سفارش آزمایشی ثبت شد</h1><p>شماره سفارش</p><b dir="ltr">{order.code}</b><p><Price value={order.total}/></p><Link className="btn primary" to={'/track?code=' + order.code}>پیگیری سفارش</Link><Link className="btn quiet" to="/orders">تاریخچه سفارش‌ها</Link></> : <Empty title="سفارش در این مرورگر پیدا نشد" action="/orders" label="تاریخچه سفارش‌ها"/>}
  </section></div>
}
