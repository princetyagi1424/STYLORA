import { useState } from 'react';
import { Heart, Star, ShoppingCart, Scale, ImageOff, ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/format';

export default function ProductCard({product}){
 const navigate=useNavigate();
 const {user,loading:authLoading}=useAuth();
 const {wishlist,compare,toggleWishlist,addToCart,beginCheckout,toggleCompare}=useShop();
 const [imageFailed,setImageFailed]=useState(false);
 const saved=wishlist.includes(product.id),compared=compare.includes(product.id);
 const price=Number(product.onlinePrice??product.price??0),cod=Number(product.codPrice??product.price??price);
 function buyNow(){beginCheckout(product.id);navigate(user?'/checkout?source=buy':'/account?next='+encodeURIComponent('/checkout?source=buy'))}
 return <article className="product-card group min-w-0 overflow-hidden rounded-xl border border-[#ededed] bg-white">
  <div className="product-card-media relative aspect-[.79] overflow-hidden bg-white">
   <Link to={'/product/'+product.id} aria-label={'View '+product.name} className="block h-full w-full">
    {!imageFailed&&product.image?<img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-[1.035]" onError={()=>setImageFailed(true)}/>:<div className="grid h-full place-items-center px-3 text-center text-[#999]"><span><ImageOff size={23} className="mx-auto"/><small className="mt-2 block text-[10px]">Photo unavailable</small></span></div>}
   </Link>
   {price>0&&price<=500&&<span className="absolute left-2 top-2 rounded-md bg-[#f8f0f5] px-2 py-1 text-[8px] font-bold text-[#9b3971]">Under ₹500</span>}
   <button onClick={()=>toggleWishlist(product.id)} aria-label={saved?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white text-[#555] shadow-sm"><Heart size={16} fill={saved?'#a33b70':'none'} color={saved?'#a33b70':'#555'}/></button>
   {product.rating&&<span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded bg-white px-2 py-1 text-[9px] font-bold text-[#444] shadow-sm"><Star size={10} fill="#e5a928" color="#c48b15"/>{Number(product.rating).toFixed(1)}</span>}
   <button onClick={()=>toggleCompare(product.id)} aria-label={compared?'Remove comparison':'Compare product'} aria-pressed={compared} className={'absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white text-[#9b3971] shadow-sm '+(compared?'ring-1 ring-[#9b3971]':'')}><Scale size={14}/></button>
  </div>
  <div className="px-2 pb-2 pt-2">
   <p className="truncate text-[9px] font-semibold uppercase tracking-[.08em] text-[#999]">{product.brand||product.category||'Everyday edit'}</p>
   <Link to={'/product/'+product.id} className="mt-1 block min-h-[34px] line-clamp-2 text-[11px] font-semibold leading-[1.4] text-[#333] sm:text-[13px]">{product.name}</Link>
   <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2"><strong className="text-[15px] font-extrabold tracking-tight text-[#222] sm:text-[17px]">{formatPrice(price)}</strong>{cod!==price&&<span className="text-[9px] text-[#888]">COD {formatPrice(cod)}</span>}</div>
   <div className="mt-2 grid grid-cols-2 gap-1.5">
    <button onClick={()=>addToCart(product.id)} className="flex min-h-9 items-center justify-center gap-1 rounded-lg border border-[#9b3971] bg-white px-1 text-[9px] font-bold text-[#9b3971] sm:text-[10px]"><ShoppingCart size={12}/> Add</button>
    <button onClick={buyNow} disabled={authLoading} className="flex min-h-9 items-center justify-center gap-1 rounded-lg bg-[#9b3971] px-1 text-[9px] font-bold text-white sm:text-[10px]">Buy now <ArrowUpRight size={12}/></button>
   </div>
  </div>
 </article>;
}