import { useState } from 'react';
import { ArrowLeft, ExternalLink, Heart, ShieldCheck, Star, ShoppingCart, Scale, ImageOff } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { formatPrice, safeMarketplaceUrl } from '../utils/format';
import { useShop } from '../context/ShopContext';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const { wishlist, compare, toggleWishlist, addToCart, toggleCompare } = useShop();
  const [imageFailed, setImageFailed] = useState(false);\n  const [selectedPhoto, setSelectedPhoto] = useState(0);

  if (!product) {
    return <section className="container-wide py-20 text-center"><h1 className="text-2xl font-bold">Product not found.</h1><Link to="/shop" className="mt-4 inline-block text-[#315b4c] underline">Back to shop</Link></section>;
  }

  const saved = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  const storeUrl = safeMarketplaceUrl(product.productUrl, product.marketplace);
  const photos = [...new Set((product.images || [product.image]).filter(Boolean))];
  const image = photos[selectedPhoto] && !imageFailed ? photos[selectedPhoto] : null;

  return (
    <section className="container-wide py-6 sm:py-9">
      <Link to="/shop" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b4c]"><ArrowLeft size={16}/> Back to products</Link>
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="min-w-0">
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-[#f3f4f2]">
            {image ? <img src={image} alt={product.name} className="h-full w-full object-contain" onError={() => setImageFailed(true)}/> : <div className="grid h-full place-items-center text-center text-[#777]"><span><ImageOff size={34} className="mx-auto"/><small className="mt-2 block text-xs">Original product photo unavailable</small></span></div>}
          </div>
          {photos.length > 1 && <div className="mt-3 grid grid-cols-5 gap-2">{photos.slice(0,5).map((photo,index)=><button key={photo} onClick={() => { setSelectedPhoto(index); setImageFailed(false); }} aria-pressed={selectedPhoto === index} className={'aspect-square overflow-hidden rounded-md border bg-white ' + (selectedPhoto === index ? 'border-[#315b4c]' : 'border-[#ddd]')}><img src={photo} alt={product.name + ' view ' + (index + 1)} className="h-full w-full object-contain"/></button>)}</div>}
        </div>

        <div>
          <span className="inline-flex rounded bg-[#edf4f0] px-2 py-1 text-xs font-bold text-[#315b4c]">{product.marketplace}</span>
          <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{product.name}</h1>
          <p className="mt-2 text-xs text-[#666]">Brand: {product.brand || 'See listing'} · Seller: {product.seller || 'See store'}</p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            {product.rating ? <><Star size={15} fill="#e3b341" color="#b0831f"/><strong>{Number(product.rating).toFixed(1)}</strong>{product.reviews ? <span className="text-[#666]">({Number(product.reviews).toLocaleString('en-IN')} ratings)</span> : null}</> : <span className="text-[#666]">Rating not available</span>}
          </div>
          <p className="mt-5 text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-2 text-sm leading-6 text-[#555]">{product.description}</p>

          <div className="mt-5 rounded-xl bg-[#f6f7f6] p-4">
            <p className="text-sm font-bold">Before you buy</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-xs leading-5 text-[#555]">
              <li>Choose your size, colour or variant on the original store.</li>
              <li>Check the seller, delivery charge and return policy.</li>
              <li>Confirm the final checkout price before placing your order.</li>
            </ol>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button onClick={() => addToCart(product.id)} className="btn-primary"><ShoppingCart size={16}/> Add to cart</button>
            <button onClick={() => toggleWishlist(product.id)} className="btn-outline"><Heart size={16} fill={saved ? '#315b4c' : 'none'} color={saved ? '#315b4c' : 'currentColor'}/>{saved ? 'Saved to wishlist' : 'Save to wishlist'}</button>
            <button onClick={() => toggleCompare(product.id)} className="btn-outline sm:col-span-2"><Scale size={16}/>{compared ? 'Remove from comparison' : 'Add to comparison'}</button>
            {storeUrl ? <a href={storeUrl} target="_blank" rel="nofollow noopener noreferrer" className="btn-primary sm:col-span-2">View product on {product.marketplace} <ExternalLink size={15}/></a> : <span className="text-xs text-red-700">Store link could not be verified.</span>}
          </div>

          <div className="mt-5 flex gap-2 rounded-xl border border-[#e7e7e7] p-3">
            <ShieldCheck size={18} className="shrink-0 text-[#315b4c]"/>
            <p className="text-[11px] leading-5 text-[#666]">{product.priceNote || 'Price snapshot only.'} STYLORA does not take payment or manage delivery. Your purchase is completed directly on the original marketplace.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
