import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { useShop } from '../context/ShopContext';
import { useCatalog } from '../context/CatalogContext';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart } = useShop();
  const { products, loading } = useCatalog();
  const items = cart.map((entry) => ({ ...entry, product: products.find((product) => product.id === entry.id) })).filter((entry) => entry.product?.image);
  const onlineSubtotal = items.reduce((sum, entry) => sum + Number(entry.product.onlinePrice ?? entry.product.price) * entry.quantity, 0);
  const codSubtotal = items.reduce((sum, entry) => sum + Number(entry.product.codPrice ?? entry.product.price) * entry.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="container-wide min-h-[58vh] py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Your shopping bag</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl font-bold">Your cart</h1><p className="mt-1 text-sm text-[#666]">{itemCount} items ready to order.</p></div>
        <Link to="/shop" className="text-sm font-semibold text-[#315b4c]">Continue shopping</Link>
      </div>
      {loading ? <p className="py-12 text-center text-sm text-[#666]">Loading your cart…</p> : items.length ? (
        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map(({product,quantity}) => (
              <article key={product.id} className="flex gap-3 rounded-xl border border-[#e8e8e8] bg-white p-3 sm:gap-4 sm:p-4">
                <Link to={'/product/'+product.id} className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#f3f4f2] sm:h-32 sm:w-28"><img src={product.image} alt={product.name} className="h-full w-full object-contain" loading="lazy"/></Link>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2"><Link to={'/product/'+product.id} className="max-w-[80%] text-sm font-semibold leading-5 hover:text-[#315b4c]">{product.name}</Link><button onClick={()=>removeFromCart(product.id)} aria-label="Remove item" className="text-xs text-[#777] hover:text-red-700"><Trash2 size={15}/></button></div>
                  <p className="mt-2 text-sm font-bold">{formatPrice(product.onlinePrice ?? product.price)} <span className="text-[10px] font-normal text-[#777]">online</span></p>
                  <p className="text-xs text-[#666]">COD: {formatPrice(product.codPrice ?? product.onlinePrice ?? product.price)}</p>
                  <div className="mt-3 inline-flex items-center rounded-lg border border-[#ddd]">
                    <button onClick={()=>updateCartQuantity(product.id,quantity-1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center"><Minus size={14}/></button>
                    <span className="min-w-8 text-center text-xs font-bold">{quantity}</span>
                    <button onClick={()=>updateCartQuantity(product.id,quantity+1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center"><Plus size={14}/></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-xl border border-[#e8e8e8] bg-[#fafbfa] p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold">Order estimate</h2>
            <div className="mt-4 space-y-3 text-sm"><div className="flex justify-between"><span className="text-[#555]">Online payment</span><strong>{formatPrice(onlineSubtotal)}</strong></div><div className="flex justify-between"><span className="text-[#555]">Cash on delivery</span><strong>{formatPrice(codSubtotal)}</strong></div></div>
            <p className="mt-4 text-[11px] leading-5 text-[#777]">Delivery fees, if applicable, will be shown before the order is confirmed. The admin will arrange the supplier purchase and delivery.</p>
            <button onClick={()=>navigate('/checkout?source=cart')} className="btn-primary mt-5 w-full">Continue to checkout <ArrowRight size={15}/></button>
          </aside>
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-[#d8dcd8] px-5 py-14 text-center"><ShoppingBag size={34} className="mx-auto text-[#315b4c]"/><h2 className="mt-3 text-xl font-bold">Your cart is empty</h2><p className="mt-1 text-sm text-[#666]">Add products and place your order here.</p><Link to="/shop" className="btn-primary mt-5">Explore products</Link></div>
      )}
    </section>
  );
}
