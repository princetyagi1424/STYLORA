import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { useShop } from '../context/ShopContext';
import { useCatalog } from '../context/CatalogContext';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart } = useShop();
  const { products, loading, onlinePaymentsEnabled } = useCatalog();
  const items = cart.map(entry=>({...entry,product:products.find(product=>product.id===entry.id)})).filter(entry=>entry.product);
  const onlineSubtotal = items.reduce((sum,entry)=>sum+Number(entry.product.onlinePrice??entry.product.price)*entry.quantity,0);
  const codSubtotal = items.reduce((sum,entry)=>sum+Number(entry.product.codPrice??entry.product.price)*entry.quantity,0);
  const itemCount = items.reduce((sum,item)=>sum+item.quantity,0);
  return <section className="container-wide min-h-[58vh] py-6 sm:py-10">
    <div className="flex items-end justify-between gap-3"><div><p className="eyebrow">Your shopping bag</p><h1 className="mt-1 text-2xl font-bold sm:text-3xl">Your cart <span className="text-base font-medium text-[#9a8d85]">({itemCount})</span></h1><p className="mt-1 text-xs text-[#82766e] sm:text-sm">Review your items before checkout.</p></div><Link to="/shop" className="shrink-0 text-xs font-bold text-[#875d57] sm:text-sm">Continue shopping</Link></div>
    {loading?<p className="py-12 text-center text-sm text-[#666]">Loading your cart…</p>:items.length?<div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6">
      <div className="space-y-3">{items.map(({product,quantity})=><article key={product.id} className="flex min-w-0 gap-3 rounded-xl border border-[#e9dfd7] bg-white p-2.5 sm:gap-4 sm:p-4">
        <Link to={'/product/'+product.id} className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#f5efea] sm:h-32 sm:w-28"><img src={product.image} alt={product.name} className="h-full w-full object-contain" loading="lazy"/></Link>
        <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="text-[10px] text-[#887b73]">{product.brand||product.category}</p><Link to={'/product/'+product.id} className="mt-1 block line-clamp-2 text-xs font-bold leading-5 sm:text-sm">{product.name}</Link></div><button onClick={()=>removeFromCart(product.id)} aria-label="Remove item" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#887b73] hover:bg-red-50 hover:text-red-700"><Trash2 size={15}/></button></div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><div><strong className="text-sm">{formatPrice(product.onlinePrice??product.price)}</strong><p className="text-[10px] text-[#82766e]">COD: {formatPrice(product.codPrice??product.onlinePrice??product.price)}</p></div><div className="inline-flex h-8 items-center rounded-lg border border-[#e7ddd5]"><button onClick={()=>updateCartQuantity(product.id,quantity-1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center"><Minus size={13}/></button><span className="min-w-7 text-center text-xs font-bold">{quantity}</span><button onClick={()=>updateCartQuantity(product.id,quantity+1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center"><Plus size={13}/></button></div></div>
        </div>
      </article>)}</div>
      <aside className="rounded-xl border border-[#e9dfd7] bg-[#f5efea] p-4 sm:p-5 lg:sticky lg:top-28"><h2 className="text-base font-bold">Price summary</h2><div className="mt-4 space-y-3 text-xs sm:text-sm">{onlinePaymentsEnabled&&<div className="flex justify-between gap-3"><span className="text-[#82766e]">Online payment total</span><strong>{formatPrice(onlineSubtotal)}</strong></div>}<div className="flex justify-between gap-3"><span className="text-[#82766e]">Cash on delivery total</span><strong>{formatPrice(codSubtotal)}</strong></div></div><div className="my-4 border-t border-[#e7ddd5]"/><div className="flex items-start gap-2 text-[10px] leading-4 text-[#82766e]"><ShieldCheck size={15} className="shrink-0 text-[#875d57]"/>Final payable amount and any delivery fee are shown before order placement.</div><button onClick={()=>navigate('/checkout?source=cart')} className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#875d57] px-4 text-sm font-bold text-white hover:bg-[#1e4839]">Continue to checkout <ArrowRight size={16}/></button></aside>
    </div>:<div className="mt-7 rounded-2xl border border-dashed border-[#d8e0da] px-5 py-14 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f4eae5] text-[#875d57]"><ShoppingBag size={27}/></span><h2 className="mt-4 text-lg font-bold">Your cart is empty</h2><p className="mt-1 text-xs text-[#82766e]">Find something useful and add it to your bag.</p><Link to="/shop" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#875d57] px-5 text-sm font-bold text-white">Explore products</Link></div>}
  </section>;
}
