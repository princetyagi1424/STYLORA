import { useState } from 'react';
import { ArrowLeft, Heart, ShieldCheck, Star, ShoppingCart, Scale, ImageOff, Zap, Truck, RotateCcw, BadgeCheck, ChevronRight } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatPrice } from '../utils/format';
import { useShop } from '../context/ShopContext';
import { useCatalog } from '../context/CatalogContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetails() {
  const {id}=useParams();const navigate=useNavigate();
  const {products,loading}=useCatalog();const {user,loading:authLoading}=useAuth();
  const product=products.find(item=>item.id===id);
  const {wishlist,compare,toggleWishlist,addToCart,beginCheckout,toggleCompare}=useShop();
  const [imageFailed,setImageFailed]=useState(false);
  if(loading)return <section className="container-wide py-20 text-center text-sm text-[#666]">Loading product…</section>;
  if(!product)return <section className="container-wide py-20 text-center"><h1 className="text-2xl font-bold">Product not found.</h1><Link to="/shop" className="mt-4 inline-block text-[#315b4c] underline">Back to shop</Link></section>;
  const saved=wishlist.includes(product.id),compared=compare.includes(product.id);
  const onlinePrice=Number(product.onlinePrice??product.price),codPrice=Number(product.codPrice??onlinePrice);
  const sourcePrice=product.sourcePrice==null?null:Number(product.sourcePrice);
  const sourceUrl=product.sourceUrl||null;
  function buyNow(){beginCheckout(product.id);navigate(user?'/checkout?source=buy':'/account?next='+encodeURIComponent('/checkout?source=buy'))}
  return <main className="container-wide pb-12 pt-4 sm:pt-7">
    <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#89928a]"><Link to="/" className="hover:text-[#285640]">Home</Link><ChevronRight size={12}/><Link to="/shop" className="hover:text-[#285640]">Shop</Link><ChevronRight size={12}/><span className="max-w-[180px] truncate text-[#3e4a41]">{product.category}</span></nav>
    <Link to="/shop" className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-[#315b4c]"><ArrowLeft size={15}/> Back to products</Link>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)] lg:gap-12">
      <div className="min-w-0">
        <div className="relative overflow-hidden rounded-[22px] border border-[#e9ede8] bg-[#f4f5f0]">
          <div className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.13em] text-[#315b4c] shadow-sm">Product preview</div>
          <button onClick={()=>toggleWishlist(product.id)} aria-label={saved?'Remove from wishlist':'Save to wishlist'} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow-md"><Heart size={18} fill={saved?'#285640':'none'} color={saved?'#285640':'#344039'}/></button>
          <div className="aspect-[.92] sm:aspect-[1.08] lg:aspect-[.94]">{!imageFailed&&product.image?<img src={product.image} alt={product.name} className="h-full w-full object-contain p-4 sm:p-8" onError={()=>setImageFailed(true)}/>:<div className="grid h-full place-items-center text-center text-[#7a847c]"><span><ImageOff size={38} className="mx-auto"/><small className="mt-3 block text-xs">Original product photo unavailable</small></span></div>}</div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2"><div className="rounded-xl bg-[#f5f7f4] p-3 text-center"><BadgeCheck size={18} className="mx-auto text-[#315b4c]"/><p className="mt-1 text-[10px] font-bold">Listing details</p></div><div className="rounded-xl bg-[#f5f7f4] p-3 text-center"><Truck size={18} className="mx-auto text-[#315b4c]"/><p className="mt-1 text-[10px] font-bold">Order updates</p></div><div className="rounded-xl bg-[#f5f7f4] p-3 text-center"><ShieldCheck size={18} className="mx-auto text-[#315b4c]"/><p className="mt-1 text-[10px] font-bold">Secure checkout</p></div></div>
      </div>
      <div className="min-w-0 lg:sticky lg:top-28">
        <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-[#edf3ed] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.13em] text-[#315b4c]">STYLORA selection</span><button onClick={()=>toggleCompare(product.id)} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#657168] hover:text-[#285640]"><Scale size={15}/>{compared?'Added to compare':'Compare'}</button></div>
        <p className="mt-5 text-[11px] font-bold uppercase tracking-[.13em] text-[#7b857e]">{product.brand||'Selected product'} · {product.category}</p>
        <h1 className="mt-2 text-[26px] font-extrabold leading-[1.13] tracking-[-.035em] text-[#202820] sm:text-3xl lg:text-[36px]">{product.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2">{product.rating?<span className="inline-flex items-center gap-1 rounded-md bg-[#edf4ef] px-2 py-1 text-xs font-extrabold text-[#315b4c]"><Star size={13} fill="#d9a83d" color="#b0831f"/>{Number(product.rating).toFixed(1)}</span>:<span className="text-xs text-[#777]">Rating unavailable</span>}{product.reviews&&<span className="text-[11px] text-[#7b857e]">{Number(product.reviews).toLocaleString('en-IN')} ratings on source listing</span>}<span className="h-1 w-1 rounded-full bg-[#bdc5bd]"/><span className="text-[11px] text-[#7b857e]">Marketplace listing</span></div>
        <div className="mt-6 rounded-2xl border border-[#e5ebe5] bg-white p-4 shadow-[0_8px_28px_rgba(31,54,38,.045)] sm:p-5">
          <div className="flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#758078]">Online payment</p><p className="mt-1 text-3xl font-black tracking-[-.04em]">{formatPrice(onlinePrice)}</p></div><span className="rounded-full bg-[#edf3ed] px-2.5 py-1 text-[9px] font-bold text-[#315b4c]">Online total</span></div>
          <div className="my-4 border-t border-dashed border-[#e2e8e2]"/>
          <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#758078]">Cash on delivery</p><p className="mt-1 text-xl font-extrabold">{formatPrice(codPrice)}</p></div><span className="text-[10px] text-[#758078]">Pay when delivered</span></div>
          {sourceUrl&&sourcePrice!==null&&<div className="mt-4 rounded-xl border border-[#dfe8df] bg-[#f5f8f4] p-3"><div className="flex items-center justify-between gap-3"><div><p className="text-[9px] font-extrabold uppercase tracking-[.12em] text-[#6b796d]">Marketplace listing price</p><p className="mt-1 text-xl font-black text-[#244b38]">{formatPrice(sourcePrice)}</p><p className="mt-0.5 text-[10px] text-[#718073]">Checked on 10 Dec 2026 · {product.sourceMarketplace}</p></div><a href={sourceUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#285640] px-4 text-[10px] font-extrabold text-white hover:bg-[#1f4632]">View source listing ↗</a></div><p className="mt-2 text-[9px] leading-4 text-[#7a857b]">{product.sourceDeliveryFee!=null?'Delivery fee '+formatPrice(product.sourceDeliveryFee)+' · estimated item total '+formatPrice(sourcePrice+Number(product.sourceDeliveryFee))+'.':'Delivery fee can vary by pincode and checkout offers.'} Marketplace price can change.</p></div>}
          <p className="mt-4 rounded-lg bg-[#f7f9f6] p-3 text-[10px] leading-5 text-[#69756b]">Final payable total is confirmed at checkout. Product stock and the supplier's current price are rechecked before fulfilment.</p>
          <div className="mt-4 grid grid-cols-2 gap-2"><button onClick={()=>addToCart(product.id)} className="btn-outline"><ShoppingCart size={16}/> Add to cart</button><button onClick={()=>toggleWishlist(product.id)} className="btn-outline"><Heart size={16} fill={saved?'#315b4c':'none'} color={saved?'#315b4c':'currentColor'}/>{saved?'Saved':'Wishlist'}</button><button onClick={buyNow} disabled={authLoading} className="btn-primary col-span-2 min-h-12"><Zap size={16}/> Buy now</button></div>
        </div>
        <div className="mt-5 space-y-3 rounded-2xl bg-[#f5f7f4] p-4 sm:p-5"><h2 className="text-sm font-extrabold">How your order works</h2><div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[11px] font-extrabold text-[#315b4c]">1</span><p className="text-[11px] leading-5 text-[#68736a]">Place your order with your delivery address and selected payment method.</p></div><div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[11px] font-extrabold text-[#315b4c]">2</span><p className="text-[11px] leading-5 text-[#68736a]">STYLORA checks product availability and arranges supplier purchase.</p></div><div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[11px] font-extrabold text-[#315b4c]">3</span><p className="text-[11px] leading-5 text-[#68736a]">Track status updates from your My Orders page.</p></div></div>
        {product.description&&<section className="mt-5"><h2 className="text-sm font-extrabold">Product details</h2><p className="mt-2 text-xs leading-6 text-[#69736b]">{product.description}</p></section>}
        <div className="mt-5 flex items-start gap-2 border-t border-[#e9ede8] pt-4"><RotateCcw size={16} className="mt-0.5 shrink-0 text-[#315b4c]"/><p className="text-[10px] leading-5 text-[#7a847c]">Returns, replacement eligibility and delivery timelines depend on the supplier and are confirmed by STYLORA before fulfilment.</p></div>
      </div>
    </div>
  </main>;
}
