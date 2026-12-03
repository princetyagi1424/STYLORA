import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ExternalLink } from 'lucide-react';
import { products } from '../data/products';
import { formatPrice, safeMarketplaceUrl } from '../utils/format';
import { useShop } from '../context/ShopContext';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart } = useShop();
  const items = cart.map((entry) => ({
    ...entry,
    product: products.find((product) => product.id === entry.id),
  })).filter((entry) => entry.product?.image && entry.product?.productUrl);
  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  return (
    <section className="container-wide min-h-[58vh] py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Your shopping list</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Your cart</h1>
          <p className="mt-1 text-sm text-[#666]">{items.reduce((sum, item) => sum + item.quantity, 0)} items saved for comparison and store checkout.</p>
        </div>
        <Link to="/shop" className="text-sm font-semibold text-[#315b4c]">Continue browsing</Link>
      </div>

      {items.length ? (
        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map(({ product, quantity }) => {
              const storeUrl = safeMarketplaceUrl(product.productUrl, product.marketplace);
              return (
                <article key={product.id} className="flex gap-3 rounded-xl border border-[#e8e8e8] bg-white p-3 sm:gap-4 sm:p-4">
                  <Link to={'/product/' + product.id} className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#f3f4f2] sm:h-32 sm:w-28">
                    <img src={product.image} alt={product.name} className="h-full w-full object-contain" loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-[#f3f4f2] px-2 py-1 text-[10px] font-bold">{product.marketplace}</span>
                      <button onClick={() => removeFromCart(product.id)} className="inline-flex items-center gap-1 text-xs text-[#777] hover:text-red-700">
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                    <Link to={'/product/' + product.id} className="mt-2 block text-sm font-semibold leading-5 hover:text-[#315b4c]">{product.name}</Link>
                    <p className="mt-1 text-lg font-bold">{formatPrice(product.price)}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-[#ddd]">
                        <button onClick={() => updateCartQuantity(product.id, quantity - 1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center"><Minus size={14}/></button>
                        <span className="min-w-8 text-center text-xs font-bold">{quantity}</span>
                        <button onClick={() => updateCartQuantity(product.id, quantity + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center"><Plus size={14}/></button>
                      </div>
                      {storeUrl && <a href={storeUrl} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#315b4c]">View at {product.marketplace} <ExternalLink size={13}/></a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="h-fit rounded-xl border border-[#e8e8e8] bg-[#fafbfa] p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold">Cart summary</h2>
            <div className="mt-4 flex justify-between text-sm text-[#555]"><span>Listed item subtotal</span><strong className="text-[#222]">{formatPrice(subtotal)}</strong></div>
            <p className="mt-3 text-xs leading-5 text-[#777]">This is a shopping shortlist, not a combined marketplace checkout. Delivery, coupons, taxes, seller availability and the final price are confirmed separately at each store.</p>
            <div className="mt-4 border-t border-[#e4e4e4] pt-4">
              <p className="text-sm font-semibold">Choose a store item to continue</p>
              <p className="mt-1 text-xs text-[#666]">Payment and delivery happen on the original marketplace.</p>
              <Link to="/shop" className="btn-primary mt-4 w-full">Find more products</Link>
            </div>
          </aside>
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-[#d8dcd8] px-5 py-14 text-center">
          <ShoppingBag size={34} className="mx-auto text-[#315b4c]"/>
          <h2 className="mt-3 text-xl font-bold">Your cart is empty</h2>
          <p className="mt-1 text-sm text-[#666]">Add products you like and keep them together here.</p>
          <Link to="/shop" className="btn-primary mt-5">Explore products</Link>
        </div>
      )}
    </section>
  );
}
