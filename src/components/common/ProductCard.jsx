import { useState } from 'react';
import { Heart, Star, ExternalLink, ShoppingCart, Scale, ImageOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { formatPrice, safeMarketplaceUrl } from '../../utils/format';

export default function ProductCard({ product }) {
  const {
    wishlist, compare, toggleWishlist, addToCart, toggleCompare,
  } = useShop();
  const [imageFailed, setImageFailed] = useState(false);
  const saved = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  const storeUrl = safeMarketplaceUrl(product.productUrl, product.marketplace);
  const hasImage = Boolean(product.image) && !imageFailed;

  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-[#e8e8e8] bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="product-photo relative aspect-[4/4.6] overflow-hidden bg-[#f3f4f2]">
        <Link to={'/product/' + product.id} aria-label={'View ' + product.name} className="block h-full w-full">
          {hasImage ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain mix-blend-multiply"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="grid h-full place-items-center px-3 text-center text-[#7a807b]">
              <span><ImageOff size={25} className="mx-auto"/><small className="mt-2 block text-[10px]">Original product photo unavailable</small></span>
            </div>
          )}
        </Link>
        <span className="absolute left-2 top-2 rounded bg-white/95 px-2 py-1 text-[10px] font-bold text-[#315b4c]">{product.marketplace}</span>
        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button onClick={() => toggleWishlist(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={saved} className="grid h-9 w-9 place-items-center rounded-full border border-[#e8e8e8] bg-white/95 shadow-sm">
            <Heart size={17} fill={saved ? '#315b4c' : 'none'} color={saved ? '#315b4c' : '#333'}/>
          </button>
          <button onClick={() => toggleCompare(product.id)} aria-label={compared ? 'Remove from comparison' : 'Compare product'} aria-pressed={compared} className={'grid h-9 w-9 place-items-center rounded-full border shadow-sm ' + (compared ? 'border-[#315b4c] bg-[#edf4f0]' : 'border-[#e8e8e8] bg-white/95')}>
            <Scale size={16} color={compared ? '#315b4c' : '#333'}/>
          </button>
        </div>
      </div>

      <div className="p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] text-[#777]">{product.brand || product.category}</span>
          {product.rating ? <span className="flex shrink-0 items-center gap-1 text-[11px] text-[#555]"><Star size={12} fill="#e3b341" color="#b0831f"/>{Number(product.rating).toFixed(1)}</span> : null}
        </div>
        <Link to={'/product/' + product.id} className="block min-h-[42px] text-[13px] font-semibold leading-5 text-[#252525] hover:text-[#315b4c]">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <strong className="text-lg">{formatPrice(product.price)}</strong>
          {product.quantity > 1 && <span className="text-[10px] text-[#666]">Pack of {product.quantity}</span>}
        </div>
        <p className="mt-1 line-clamp-2 min-h-[30px] text-[10px] leading-4 text-[#777]">
          {product.priceNote || 'Check the final price on the marketplace.'}
        </p>
        <div className="mt-3 grid grid-cols-[1fr_42px] gap-2">
          <button onClick={() => addToCart(product.id)} className="flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#315b4c] px-2 text-xs font-bold text-white hover:bg-[#25483b]">
            <ShoppingCart size={14}/> Add to cart
          </button>
          <Link to={'/product/' + product.id} aria-label={'View product details for ' + product.name} className="grid min-h-10 place-items-center rounded-md border border-[#ddd] text-[#333] hover:bg-[#f5f7f5]">
            <ExternalLink size={15}/>
          </Link>
        </div>
        {storeUrl ? <span className="sr-only">A verified marketplace link is available.</span> : null}
      </div>
    </article>
  );
}
