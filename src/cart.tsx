import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { colors, findProduct, number } from './catalog'
import { lineKey, useShop } from './store'
import { Price } from './ui'

export function CartLines() {
  const { lines, quantity } = useShop()
  return <ul className="cart-lines">{lines.map(line => {
    const product = findProduct(line.id)
    if (!product) return null
    const key = lineKey(line)
    return <li key={key}>
      <Link to={'/product/' + line.id}><img src={product.images[0]} alt="" width="90" height="90"/></Link>
      <div className="line-info"><Link to={'/product/' + line.id}>{product.name}</Link><small>{colors[line.color][0]} · {line.model}</small><Price value={line.quantity * product.price}/></div>
      <div className="qty"><button onClick={() => quantity(key, line.quantity + 1)} aria-label="افزایش تعداد"><Plus size={16}/></button><b aria-label="تعداد">{number(line.quantity)}</b><button onClick={() => quantity(key, line.quantity - 1)} aria-label="کاهش تعداد"><Minus size={16}/></button></div>
      <button className="icon delete" onClick={() => quantity(key, 0)} aria-label="حذف محصول"><Trash2 size={18}/></button>
    </li>
  })}</ul>
}
