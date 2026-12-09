import { useState } from 'react';
import { Heart, Star, ShoppingCart, Scale, ImageOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/format';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { wishlist, compare, toggleWishlist, addToCart, beginCheckout, toggleCompare } = useShop();
  const [imageFailed, setImageFailed] = useState(false);
  function buyNow() {
    beginCheckout(product.id);
    navigate(user ? '/checkout?source=buy' : '/account?next=' + encodeURIComponent('/checkout?source=buy'));
  }
  const saved = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  return <article className="group min-w-0 overflow-hidden rounded-xl border border-[#e8ede9] bg-white transition hover:border-[#c5d6ca] hover:shadow-[0_8px_24px_rgba(26,54,36,.08)]">
    <div className="product-photo relative aspect-[.82] overflow-hidden bg-[#f5f7f5] sm:aspect-[.88]">
      <Link to={'/product/'+product.id} aria-label={'View '+product.name} className="block h-full w-full">
        {!imageFailed&&product.image?<img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.025]" onError={()=>setImageFailed(true)}/>:<div className="grid h-full place-items-center px-3 text-center text-[#7a807b]"><span><ImageOff size={23} className="mx-auto"/><small className="mt-2 block text-[10px]">Photo unavailable</small></span></div>}
      </Link>
      <button onClick={()=>toggleWishlist(product.id)} aria-label={saved?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-[#e8ede9] bg-white/95 shadow-sm sm:h-9 sm:w-9"><Heart size={16} fill={saved?'#285b49':'none'} color={saved?'#285b49':'#344039'}/></button>
      {product.rating&&<span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-1 text-[10px] font-bold text-[#364239] shadow-sm"><Star size={11} fill="#e3b341" color="#b0831f"/>{Number(product.rating).toFixed(1)}</span>}
    </div>
    <div className="p-2.5 sm:p-3">
      <div className="flex items-center justify-between gap-2"><span className="truncate text-[10px] font-semibold text-[#778179]">{product.brand||product.category}</span><button onClick={()=>toggleCompare(product.id)} aria-label={compared?'Remove comparison':'Compare product'} aria-pressed={compared} className={'grid h-7 w-7 shrink-0 place-items-center rounded-full '+(compared?'bg-[#edf4ef] text-[#285b49]':'text-[#89928b] hover:bg-[#f2f5f2]')}><Scale size={14}/></button></div>
      <Link to={'/product/'+product.id} className="mt-1 block min-h-[38px] line-clamp-2 text-[12px] font-semibold leading-[1.45] text-[#273029] hover:text-[#285b49] sm:text-[13px]">{product.name}</Link>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5"><strong className="text-[16px] tracking-tight sm:text-lg">{formatPrice(product.onlinePrice??product.price)}</strong><span className="text-[9px] text-[#818a83]">STYLORA online</span></div>
      {product.sourcePrice!=null&&product.sourceUrl?<div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 rounded-md bg-[#f1f6f1] px-2 py-1.5"><span className="text-[10px] font-bold text-[#315b49]">{product.sourceMarketplace} {formatPrice(product.sourcePrice)}{product.sourceDeliveryFee!=null?' + '+formatPrice(product.sourceDeliveryFee)+' delivery':''}</span><a href={product.sourceUrl} target="_blank" rel="noreferrer" onClick={event=>event.stopPropagation()} className="text-[9px] font-extrabold text-[#285640] underline underline-offset-2">Source link ↗</a></div>:null}
      <p className="mt-0.5 text-[10px] text-[#68716b]">COD {formatPrice(product.codPrice??product.price)}</p>
      <div className="mt-2.5 grid grid-cols-[1fr_38px] gap-1.5 sm:grid-cols-2">
        <button onClick={()=>addToCart(product.id)} className="flex min-h-9 items-center justify-center gap-1 rounded-lg border border-[#d7e2d9] px-1.5 text-[10px] font-bold text-[#285b49] hover:bg-[#f3f7f4] sm:text-[11px]"><ShoppingCart size={13}/> <span className="hidden min-[380px]:inline">Add</span><span className="min-[380px]:hidden">Cart</span></button>
        <button onClick={buyNow} disabled={authLoading} className="min-h-9 rounded-lg bg-[#285b49] px-2 text-[10px] font-bold text-white hover:bg-[#1e4839] disabled:opacity-60 sm:text-[11px]">Buy now</button>
      </div>
    </div>
  </article>;
}
