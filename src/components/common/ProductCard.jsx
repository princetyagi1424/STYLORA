import { useState } from 'react';
import { Heart, Star, ShoppingCart, Scale, ImageOff, Zap } from 'lucide-react';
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
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-[#e8e8e8] bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="product-photo relative aspect-[4/4.6] overflow-hidden bg-[#f3f4f2]">
        <Link to={'/product/' + product.id} aria-label={'View ' + product.name} className="block h-full w-full">
          {!imageFailed && product.image ? <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain" onError={() => setImageFailed(true)}/> :
            <div className="grid h-full place-items-center px-3 text-center text-[#7a807b]"><span><ImageOff size={25} className="mx-auto"/><small className="mt-2 block text-[10px]">Product photo unavailable</small></span></div>}
        </Link>
        <span className="absolute left-2 top-2 rounded bg-white/95 px-2 py-1 text-[10px] font-bold text-[#315b4c]">STYLORA</span>
        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button onClick={() => toggleWishlist(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={saved} className="grid h-9 w-9 place-items-center rounded-full border border-[#e8e8e8] bg-white/95 shadow-sm"><Heart size={17} fill={saved ? '#315b4c' : 'none'} color={saved ? '#315b4c' : '#333'}/></button>
          <button onClick={() => toggleCompare(product.id)} aria-label={compared ? 'Remove from comparison' : 'Compare product'} aria-pressed={compared} className={'grid h-9 w-9 place-items-center rounded-full border shadow-sm ' + (compared ? 'border-[#315b4c] bg-[#edf4f0]' : 'border-[#e8e8e8] bg-white/95')}><Scale size={16} color={compared ? '#315b4c' : '#333'}/></button>
        </div>
      </div>
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] text-[#777]">{product.brand || product.category}</span>
          {product.rating ? <span className="flex shrink-0 items-center gap-1 text-[11px] text-[#555]"><Star size={12} fill="#e3b341" color="#b0831f"/>{Number(product.rating).toFixed(1)}</span> : null}
        </div>
        <Link to={'/product/' + product.id} className="block min-h-[42px] text-[13px] font-semibold leading-5 text-[#252525] hover:text-[#315b4c]">{product.name}</Link>
        <div className="mt-2 flex items-end justify-between gap-2"><strong className="text-lg">{formatPrice(product.onlinePrice ?? product.price)}</strong><span className="text-[10px] text-[#777]">Online</span></div>
        <p className="mt-1 min-h-[28px] text-[10px] leading-4 text-[#777]">COD: {formatPrice(product.codPrice ?? product.price)}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => addToCart(product.id)} className="flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#315b4c] px-2 text-[11px] font-bold text-[#315b4c] hover:bg-[#edf4f0]"><ShoppingCart size={13}/> Add to cart</button>
          <button onClick={buyNow} disabled={authLoading} className="flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#315b4c] px-2 text-[11px] font-bold text-white hover:bg-[#25483b] disabled:opacity-60"><Zap size={13}/> Buy now</button>
          <Link to={'/product/' + product.id} className="col-span-2 flex min-h-8 items-center justify-center rounded-md bg-[#f5f6f5] text-[10px] font-semibold text-[#555] hover:bg-[#edf4f0]">View product details</Link>
        </div>
      </div>
    </article>
  );
}
