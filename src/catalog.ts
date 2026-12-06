export const categories = [
  { id: 'mobile', name: 'موبایل و تبلت', image: 1, color: '#e8ede7' },
  { id: 'computer', name: 'لپ‌تاپ و کامپیوتر', image: 7, color: '#e9edf4' },
  { id: 'accessories', name: 'لوازم جانبی دیجیتال', image: 13, color: '#f1e7db' },
  { id: 'gaming', name: 'گیمینگ', image: 20, color: '#eae6f3' },
  { id: 'home', name: 'خانه و آشپزخانه', image: 25, color: '#f2e7db' },
  { id: 'style', name: 'پوشاک و اکسسوری', image: 31, color: '#e9ebdf' },
] as const

export const colors = {
  navy: ['سرمه‌ای', '#223a55'], black: ['مشکی', '#232328'], white: ['سفید', '#ecebe4'],
  orange: ['نارنجی', '#ff7020'], green: ['سبز', '#678879'], silver: ['نقره‌ای', '#b6bbcb'],
  purple: ['بنفش', '#877ca5'], cream: ['کرم', '#d2bda0'], blue: ['آبی', '#5d8abd'],
} as const
export type Color = keyof typeof colors

type Row = [string, string, string, number, number, Color, string, string]
const rows: Row[] = [
  ['گوشی نووا وان پرو', 'Nova One Pro', 'Nova', 28900000, 13, 'navy', '۲۵۶ گیگابایت', 'نمایشگر ۶٫۷ اینچی OLED'],
  ['گوشی آرتا ایر', 'Arta Air', 'Arta', 17900000, 0, 'blue', '۱۲۸ گیگابایت', 'باتری ۵۰۰۰ میلی‌آمپر ساعت'],
  ['گوشی لومن مینی', 'Lumen Mini', 'Lumen', 15900000, 6, 'cream', '۱۲۸ گیگابایت', 'نمایشگر ۶٫۱ اینچی'],
  ['گوشی نووا مکس', 'Nova Max', 'Nova', 36800000, 8, 'silver', '۵۱۲ گیگابایت', 'دوربین اصلی ۵۰ مگاپیکسل'],
  ['تبلت آرتا ویو', 'Arta View', 'Arta', 20900000, 7, 'silver', '۱۲۸ گیگابایت', 'نمایشگر ۱۱ اینچی'],
  ['تبلت پیکسل استودیو', 'Pixel Studio', 'Pixel', 23900000, 0, 'purple', '۲۵۶ گیگابایت', 'همراه قلم دیجیتال'],
  ['لپ‌تاپ نووا اسلیم ۱۴', 'Nova Slim 14', 'Nova', 44900000, 8, 'navy', '۵۱۲ گیگابایت', 'رم ۱۶ گیگابایت'],
  ['لپ‌تاپ لومن ایر ۱۳', 'Lumen Air 13', 'Lumen', 39800000, 0, 'silver', '۵۱۲ گیگابایت', 'نمایشگر ۱۳٫۳ اینچی IPS'],
  ['لپ‌تاپ گیمینگ فورج ۱۵', 'Forge 15', 'Forge', 64900000, 10, 'black', '۱ ترابایت', 'نمایشگر ۱۴۴ هرتز'],
  ['کیس آماده پیکسل کور', 'Pixel Core', 'Pixel', 52500000, 0, 'white', '۱ ترابایت', 'رم ۳۲ گیگابایت'],
  ['مانیتور آرتا ۲۷', 'Arta Vision 27', 'Arta', 11800000, 12, 'black', '۲۷ اینچ', 'رزولوشن QHD'],
  ['صفحه‌کلید نووا لایت', 'Nova Key Lite', 'Nova', 1890000, 0, 'black', 'چیدمان ۸۷ کلید', 'اتصال USB-C'],
  ['هدفون بی‌سیم نووا استودیو', 'Nova Studio', 'Nova', 4290000, 25, 'navy', 'نسخه استاندارد', 'حذف نویز فعال و ۳۵ ساعت شارژدهی'],
  ['ایرباد لومن بادز', 'Lumen Buds', 'Lumen', 2490000, 15, 'cream', 'با کیس شارژ', 'بلوتوث ۵٫۳'],
  ['اسپیکر قابل حمل فورج بیت', 'Forge Beat', 'Forge', 3150000, 11, 'orange', '۲۰ وات', 'مقاومت در برابر پاشش آب'],
  ['ساعت هوشمند نووا اکتیو', 'Nova Active', 'Nova', 3650000, 18, 'green', '۴۴ میلی‌متر', 'پایش فعالیت و ضربان قلب'],
  ['پاوربانک آرتا شارژ', 'Arta Charge', 'Arta', 1480000, 0, 'orange', '۲۰٬۰۰۰ میلی‌آمپر ساعت', 'شارژ ۳۰ وات'],
  ['ماوس بی‌سیم لومن فلو', 'Lumen Flow', 'Lumen', 1190000, 8, 'silver', 'نسخه بی‌سیم', 'حسگر ۱۶۰۰ DPI'],
  ['کنسول بازی فورج وان', 'Forge One', 'Forge', 29900000, 5, 'white', '۱ ترابایت', 'خروجی تصویر 4K'],
  ['دسته بازی فورج پالس', 'Forge Pulse', 'Forge', 2890000, 20, 'black', 'نسخه بی‌سیم', 'لرزش قابل تنظیم'],
  ['هدست گیمینگ پیکسل آرک', 'Pixel Arc', 'Pixel', 2580000, 10, 'black', 'اتصال USB', 'صدای فراگیر مجازی'],
  ['کیبورد مکانیکی فورج اسپارک', 'Forge Spark', 'Forge', 4350000, 14, 'black', '۷۵ درصد', 'نورپردازی RGB'],
  ['ماوس گیمینگ فورج شیفت', 'Forge Shift', 'Forge', 1790000, 7, 'black', 'نسخه سیمی', 'حسگر ۱۲٬۰۰۰ DPI'],
  ['صندلی گیمینگ فورج ریس', 'Forge Race', 'Forge', 12400000, 0, 'orange', 'سایز استاندارد', 'پشتی قابل تنظیم'],
  ['اسپرسوساز لومن باریستا', 'Lumen Barista', 'Lumen', 8690000, 16, 'cream', '۱٫۲ لیتر', 'پمپ ۱۵ بار و نازل بخار'],
  ['هواپز آرتا کریسپ', 'Arta Crisp', 'Arta', 7290000, 12, 'black', '۵ لیتر', 'هشت برنامه پخت'],
  ['همزن کاسه‌دار آرتا میکس', 'Arta Mix', 'Arta', 6380000, 0, 'silver', '۴٫۵ لیتر', 'توان ۱۰۰۰ وات'],
  ['توستر لومن سان', 'Lumen Sun', 'Lumen', 2950000, 8, 'green', 'دو اسلایس', 'شش درجه برشتگی'],
  ['جارو شارژی لومن سوئیفت', 'Lumen Swift', 'Lumen', 9100000, 5, 'silver', 'نسخه سبک', '۴۵ دقیقه شارژدهی'],
  ['جارو رباتیک نووا کلین', 'Nova Clean', 'Nova', 18500000, 9, 'black', 'با پایه شارژ', 'نقشه‌برداری لیزری'],
  ['کتانی اوربیت دیلی', 'Orbit Daily', 'Orbit', 2780000, 15, 'white', '۴۱', 'رویه تنفس‌پذیر'],
  ['کوله‌پشتی نورد سیتی', 'Nord City', 'Nord', 1670000, 10, 'navy', '۲۰ لیتر', 'جیب لپ‌تاپ ۱۵ اینچی'],
  ['سویشرت اوربیت کلاسیک', 'Orbit Classic', 'Orbit', 1350000, 0, 'cream', 'M', 'پارچه دورس پنبه‌ای'],
  ['کلاه نورد سان‌وایزر', 'Nord Sunvisor', 'Nord', 490000, 0, 'cream', 'فری‌سایز', 'بند تنظیم‌شونده'],
  ['عینک آفتابی اوربیت وِیو', 'Orbit Wave', 'Orbit', 1420000, 10, 'cream', 'عرض ۵۲ میلی‌متر', 'عدسی UV400'],
  ['ساعت مچی نورد تایم', 'Nord Time', 'Nord', 3100000, 0, 'cream', '۴۰ میلی‌متر', 'بند چرمی و موتور کوارتز'],
]

export const asset = (file: string) => import.meta.env.BASE_URL + file
export const photo = (id: number) => asset('media/product-' + id + '.webp')
export const number = (value: number) => new Intl.NumberFormat('fa-IR').format(value)
export const products = rows.map(([name, en, brand, price, discount, color, model, feature], index) => {
  const id = index + 1
  const category = categories[Math.floor(index / 6)].id
  return {
    id, name, en, brand, price, discount, oldPrice: Math.round(price / (1 - discount / 100) / 1000) * 1000,
    category, colors: [color, color === 'black' ? 'silver' : 'black'] as Color[],
    stock: id % 17 === 0 ? 0 : (id * 3) % 18 + 3,
    models: id === 31 ? ['۴۰', '۴۱', '۴۲', '۴۳'] : id === 33 ? ['S', 'M', 'L', 'XL'] : [model],
    feature, rating: 4 + (id * 7 % 10) / 10,
    images: id === 13 ? [photo(id), asset('media/angle-side.webp'), asset('media/angle-fold.webp')] : id === 20 ? [photo(id), asset('media/angle-game-front.webp'), asset('media/angle-game-back.webp')] : id === 25 ? [photo(id), asset('media/angle-coffee-side.webp'), asset('media/angle-coffee-detail.webp')] : [photo(id)],
    description: en + ' برای استفادهٔ روزمره در دستهٔ ' + categories[Math.floor(index / 6)].name + ' طراحی شده است. ویژگی اصلی این مدل، ' + feature + ' است. رنگ و مدل را پیش از افزودن به سبد انتخاب کنید.',
    reviews: [{ author: 'خریدار نمونه', rating: 5, text: 'کیفیت ساخت و جزئیات محصول رضایت‌بخش بود.' }, { author: 'کاربر آزمایشی', rating: 4, text: 'مشخصات محصول با توضیحات صفحه هم‌خوانی داشت.' }],
  }
})
export type Product = (typeof products)[number]
export const findProduct = (id: number) => products[id - 1]
export const deals = [13, 20, 16, 25, 14, 31, 1, 21].map(findProduct)
export const brands = [...new Set(products.map(product => product.brand))]
export const normalize = (value: string) => value.toLocaleLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s\u200c\-]+/g, '')
export const matches = (product: Product, query: string) => normalize([product.name, product.en, product.brand, categories.find(c => c.id === product.category)?.name].join(' ')).includes(normalize(query))
