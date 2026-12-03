import { Heart, Star, ArrowUpRight, Shirt, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { formatPrice } from '../../utils/format';

const tags = {
  Amazon: 'bg-[#fff1d6] text-[#8a4b00]',
  Flipkart: 'bg-[#e8f2ff] text-[#1554a3]',
  Meesho: 'bg-[#ffe8f0] text-[#a52a5a]',
  Myntra: 'bg-[#ffe7e7] text-[#a51f37]',
};

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useShop();
  const saved = wishlist.includes(product.id);
  return <article className="product-card group min-w-0">
    <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e5dc]">
      <Link to={'/product/' + product.id} aria-label={'View ' + product.name} className="relative block h-full w-full">
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#e9e5dc] to-[#d6cfc1] text-[#8b806f]">
          {product.category === 'Bottoms' ? <ShoppingBag size={38} strokeWidth={1.1}/> : <Shirt size={38} strokeWidth={1.1}/>}
          <span className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[.15em]">{product.marketplace} listing</span>
        </div>
        {product.image && <img className="card-image absolute inset-0 h-full w-full object-cover" src={product.image} alt={product.name} loading="lazy" onError={(event) => event.currentTarget.remove()}/>}
      </Link>
      {product.badge && <span className="absolute left-3 top-3 max-w-[72%] bg-[#f7f5f1]/95 px-2.5 py-1 text-[9px] font-bold tracking-[.12em]">{product.badge}</span>}
      <button onClick={() => toggleWishlist(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved} className="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#fffefa]/95 transition hover:scale-105">
        <Heart size={16} fill={saved ? '#a66e63' : 'none'} color={saved ? '#a66e63' : '#292a27'}/>
      </button>
      <Link to={'/product/' + product.id} className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-[#fffefa] opacity-0 transition group-hover:opacity-100" aria-label="View product"><ArrowUpRight size={17}/></Link>
    </div>
    <div className="pt-3">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className={'rounded-full px-2 py-1 text-[9px] font-bold ' + (tags[product.marketplace] || 'bg-[#eee] text-[#444]')}>{product.marketplace}</span>
        {product.rating ? <span className="flex shrink-0 items-center gap-1 text-[11px] text-[#77766f]"><Star size={11} fill="#b18b59" color="#b18b59"/> {product.rating.toFixed(1)}{product.reviews ? ' (' + product.reviews.toLocaleString('en-IN') + ')' : ''}</span> : <span className="text-[10px] text-[#8b8982]">No rating data</span>}
      </div>
      <Link to={'/product/' + product.id} className="mt-1 block min-h-[2.5rem] text-sm font-semibold leading-5 hover:underline">{product.name}</Link>
      <div className="mt-1 flex items-center justify-between gap-2"><span className="text-sm font-semibold">{formatPrice(product.price)}</span>{product.quantity > 1 && <span className="text-[10px] text-[#8b704b]">Pack of {product.quantity}</span>}</div>
      <p className="mt-1 text-[10px] leading-4 text-[#8b8982]">{product.priceNote}</p>
    </div>
  </article>;
}
