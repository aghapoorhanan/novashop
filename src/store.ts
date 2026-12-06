import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { findProduct, type Color } from './catalog'

export interface Line { id: number; color: Color; model: string; quantity: number }
export interface Order { code: string; date: number; city: string; method: string; lines: Line[]; total: number }
export const lineKey = (line: Pick<Line, 'id' | 'color' | 'model'>) => [line.id, line.color, line.model].join('|')
export const shipping = (subtotal: number, method = 'standard') => subtotal >= 2000000 ? 0 : method === 'fast' ? 119000 : 59000
export function totals(lines: Line[], coupon: boolean, method?: string) {
  const subtotal = lines.reduce((sum, line) => sum + (findProduct(line.id)?.price || 0) * line.quantity, 0)
  const discount = coupon ? Math.round(subtotal * 0.1) : 0
  const delivery = subtotal ? shipping(subtotal, method) : 0
  return { subtotal, discount, delivery, total: subtotal - discount + delivery }
}

interface Shop {
  lines: Line[]; favorites: number[]; compare: number[]; recent: number[]; orders: Order[];
  city: string; account: string; coupon: boolean; toast: string; cartOpen: boolean;
  drawer: (open: boolean) => void; notify: (message: string) => void;
  add: (line: Omit<Line, 'quantity'>) => void; quantity: (key: string, value: number) => void;
  favorite: (id: number) => void; toggleCompare: (id: number) => void; view: (id: number) => void;
  setCity: (city: string) => void; setAccount: (name: string) => void;
  useCoupon: (code: string) => boolean; place: (city: string, method: string) => Order | undefined;
}

export const useShop = create<Shop>()(persist((set, get) => ({
  lines: [], favorites: [], compare: [], recent: [], orders: [], city: '', account: '', coupon: false, toast: '', cartOpen: false,
  drawer: cartOpen => set({ cartOpen }), notify: toast => set({ toast }),
  add: line => {
    const { lines } = get()
    const stock = findProduct(line.id)?.stock || 0
    const inCart = lines.filter(item => item.id === line.id).reduce((sum, item) => sum + item.quantity, 0)
    if (inCart >= stock) return set({ toast: 'تعداد انتخاب‌شده به سقف موجودی رسیده است.' })
    const key = lineKey(line)
    const exists = lines.some(item => lineKey(item) === key)
    set({ lines: exists ? lines.map(item => lineKey(item) === key ? { ...item, quantity: item.quantity + 1 } : item) : [...lines, { ...line, quantity: 1 }], toast: 'به سبد خرید اضافه شد.' })
  },
  quantity: (key, value) => {
    const { lines } = get()
    const current = lines.find(line => lineKey(line) === key)
    if (!current) return
    const others = lines.filter(line => line.id === current.id && lineKey(line) !== key).reduce((sum, line) => sum + line.quantity, 0)
    if (value > findProduct(current.id).stock - others) return set({ toast: 'تعداد انتخاب‌شده به سقف موجودی رسیده است.' })
    set({ lines: value <= 0 ? lines.filter(line => lineKey(line) !== key) : lines.map(line => lineKey(line) === key ? { ...line, quantity: value } : line) })
  },
  favorite: id => {
    const { favorites } = get()
    const exists = favorites.includes(id)
    set({ favorites: exists ? favorites.filter(item => item !== id) : [...favorites, id], toast: exists ? 'از علاقه‌مندی‌ها حذف شد.' : 'به علاقه‌مندی‌ها اضافه شد.' })
  },
  toggleCompare: id => {
    const { compare } = get()
    if (compare.includes(id)) return set({ compare: compare.filter(item => item !== id), toast: 'از مقایسه حذف شد.' })
    if (compare.length >= 4) return set({ toast: 'حداکثر ۴ محصول را می‌توان مقایسه کرد.' })
    set({ compare: [...compare, id], toast: 'به مقایسه اضافه شد.' })
  },
  view: id => set(state => ({ recent: [id, ...state.recent.filter(item => item !== id)].slice(0, 12) })),
  setCity: city => set({ city }),
  setAccount: account => set({ account }),
  useCoupon: code => {
    if (code.trim().toUpperCase() !== 'DEMO10') return false
    set({ coupon: true, toast: 'تخفیف ۱۰ درصدی اعمال شد.' })
    return true
  },
  place: (city, method) => {
    const { lines, coupon, orders } = get()
    if (!lines.length || !city) return
    const order = { code: 'NOVA-' + crypto.randomUUID().slice(0, 8).toUpperCase(), date: Date.now(), city, method, lines, total: totals(lines, coupon, method).total }
    set({ orders: [order, ...orders], lines: [], coupon: false, city, toast: 'سفارش آزمایشی ثبت شد.' })
    return order
  },
}), {
  name: 'novashop-v1',
  partialize: ({ lines, favorites, compare, recent, orders, city, account, coupon }) => ({ lines, favorites, compare, recent, orders, city, account, coupon }),
}))
