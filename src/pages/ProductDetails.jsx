import { useState } from 'react';
import { ArrowLeft, Heart, ShieldCheck, Star, ShoppingCart, Scale, ImageOff, Zap } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatPrice } from '../utils/format';
import { useShop } from '../context/ShopContext';
import { useCatalog } from '../context/CatalogContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading } = useCatalog();
  const { user, loading: authLoading } = useAuth();
  const product = products.find((item) => item.id === id);
  const { wishlist, compare, toggleWishlist, addToCart, beginCheckout, toggleCompare } = useShop();
  const [imageFailed, setImageFailed] = useState(false);
  if (loading) return <section className="container-wide py-20 text-center text-sm text-[#666]">Loading product…</section>;
  if (!product) return <section className="container-wide py-20 text-center"><h1 className="text-2xl font-bold">Product not found.</h1><Link to="/shop" className="mt-4 inline-block text-[#315b4c] underline">Back to shop</Link></section>;

  const saved = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  const codPrice = Number(product.codPrice ?? product.onlinePrice);
  const onlinePrice = Number(product.onlinePrice ?? product.price);

  function buyNow() {
    beginCheckout(product.id);
    navigate(user ? '/checkout?source=buy' : '/account?next=' + encodeURIComponent('/checkout?source=buy'));
  }

  return (
    <section className="container-wide py-6 sm:py-9">
      <Link to="/shop" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b4c]"><ArrowLeft size={16}/> Back to products</Link>
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="min-w-0">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-[#f3f4f2]">
            {!imageFailed && product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-contain" onError={() => setImageFailed(true)}/> : <div className="grid h-full place-items-center text-center text-[#777]"><span><ImageOff size={34} className="mx-auto"/><small className="mt-2 block text-xs">Original product photo unavailable</small></span></div>}
          </div>
        </div>
        <div>
          <span className="inline-flex rounded bg-[#edf4f0] px-2 py-1 text-xs font-bold text-[#315b4c]">STYLORA VERIFIED LISTING</span>
          <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{product.name}</h1>
          <p className="mt-2 text-xs text-[#666]">Brand: {product.brand || 'As listed'} · Category: {product.category}</p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            {product.rating ? <><Star size={15} fill="#e3b341" color="#b0831f"/><strong>{Number(product.rating).toFixed(1)}</strong>{product.reviews ? <span className="text-[#666]">({Number(product.reviews).toLocaleString('en-IN')} ratings)</span> : null}</> : <span className="text-[#666]">Rating not available</span>}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#e7e7e7] p-4"><p className="text-xs font-semibold text-[#666]">Online payment</p><p className="mt-1 text-2xl font-bold">{formatPrice(onlinePrice)}</p><span className="text-[10px] text-[#315b4c]">7% service margin</span></div>
            <div className="rounded-xl border border-[#e7e7e7] p-4"><p className="text-xs font-semibold text-[#666]">Cash on delivery</p><p className="mt-1 text-2xl font-bold">{formatPrice(codPrice)}</p><span className="text-[10px] text-[#315b4c]">10% service margin</span></div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[#555]">{product.description}</p>

          <div className="mt-5 rounded-xl bg-[#f6f7f6] p-4">
            <p className="text-sm font-bold">How STYLORA shopping works</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-xs leading-5 text-[#555]">
              <li>Place your order and share your delivery address.</li>
              <li>STYLORA admin arranges the purchase from the supplier.</li>
              <li>Follow your order status in My Orders until delivery.</li>
            </ol>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button onClick={() => addToCart(product.id)} className="btn-outline"><ShoppingCart size={16}/> Add to cart</button>
            <button onClick={() => toggleWishlist(product.id)} className="btn-outline"><Heart size={16} fill={saved ? '#315b4c' : 'none'} color={saved ? '#315b4c' : 'currentColor'}/>{saved ? 'Saved to wishlist' : 'Save to wishlist'}</button>
            <button onClick={() => toggleCompare(product.id)} className="btn-outline sm:col-span-2"><Scale size={16}/>{compared ? 'Remove from comparison' : 'Compare product'}</button>
            <button onClick={buyNow} disabled={authLoading} className="btn-primary sm:col-span-2 disabled:cursor-wait disabled:opacity-60"><Zap size={16}/> Buy now</button>
          </div>

          <div className="mt-5 flex gap-2 rounded-xl border border-[#e7e7e7] p-3">
            <ShieldCheck size={18} className="shrink-0 text-[#315b4c]"/>
            <p className="text-[11px] leading-5 text-[#666]">Your supplier details stay private. The final order price is shown before you place the order. Product availability and the supplier's current price are rechecked by the admin before purchase.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
