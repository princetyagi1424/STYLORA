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
  return <article className="product-card group min-w-0">
    <div className="product-card-media relative aspect-[.79] overflow-hidden rounded-[17px] bg-[#eee9e3] sm:rounded-[20px]">
      <Link to={'/product/'+product.id} aria-label={'View '+product.name} className="block h-full w-full">
        {!imageFailed&&product.image?<img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.045]" onError={()=>setImageFailed(true)}/>:<div className="grid h-full place-items-center px-3 text-center text-[#95877e]"><span><ImageOff size={23} className="mx-auto"/><small className="mt-2 block text-[10px]">Photo unavailable</small></span></div>}
      </Link>
      {price>0&&price<=500&&<span className="absolute left-2 top-2 rounded-full bg-[#292321] px-2 py-1 text-[8px] font-extrabold uppercase tracking-[.1em] text-white">Under ₹500</span>}
      <button onClick={()=>toggleWishlist(product.id)} aria-label={saved?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white text-[#292321] shadow-sm transition hover:scale-105"><Heart size={16} fill={saved?'#875d57':'none'} color={saved?'#875d57':'#39312d'}/></button>
      {product.rating&&<span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[9px] font-bold text-[#403832] shadow-sm"><Star size={10} fill="#d6a34d" color="#b17c2d"/>{Number(product.rating).toFixed(1)}</span>}
      <button onClick={()=>toggleCompare(product.id)} aria-label={compared?'Remove comparison':'Compare product'} aria-pressed={compared} className={'absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white shadow-sm '+(compared?'text-[#875d57]':'text-[#74675f]')}><Scale size={14}/></button>
    </div>
    <div className="px-0.5 pb-1 pt-2.5">
      <p className="truncate text-[9px] font-bold uppercase tracking-[.1em] text-[#99877d]">{product.brand||product.category||'Everyday edit'}</p>
      <Link to={'/product/'+product.id} className="mt-1 block min-h-[36px] line-clamp-2 text-[11px] font-bold leading-[1.45] text-[#292321] hover:text-[#875d57] sm:text-[13px]">{product.name}</Link>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2"><strong className="text-[15px] tracking-tight text-[#292321] sm:text-[17px]">{formatPrice(price)}</strong><span className="text-[9px] text-[#8d8078]">online</span></div>
      {cod!==price&&<p className="mt-0.5 text-[9px] text-[#8d8078]">COD {formatPrice(cod)}</p>}
      <div className="mt-2 grid grid-cols-[1fr_1fr] gap-1.5">
        <button onClick={()=>addToCart(product.id)} className="flex min-h-9 items-center justify-center gap-1 rounded-full border border-[#d9ccc4] bg-white px-1 text-[9px] font-extrabold text-[#5b4942] transition hover:bg-[#f8f1ec] sm:text-[10px]"><ShoppingCart size={12}/> Add</button>
        <button onClick={buyNow} disabled={authLoading} className="flex min-h-9 items-center justify-center gap-1 rounded-full bg-[#292321] px-1 text-[9px] font-extrabold text-white transition hover:bg-[#493b36] disabled:opacity-60 sm:text-[10px]">Buy now <ArrowUpRight size={12}/></button>
      </div>
    </div>
  </article>;
}