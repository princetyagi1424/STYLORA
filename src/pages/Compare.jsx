import { Link } from 'react-router-dom';
import { ArrowLeftRight, X, ExternalLink } from 'lucide-react';
import { products } from '../data/products';
import { formatPrice, safeMarketplaceUrl } from '../utils/format';
import { useShop } from '../context/ShopContext';

export default function Compare() {
  const { compare, toggleCompare } = useShop();
  const items = compare.map((id) => products.find((product) => product.id === id)).filter((product) => product?.image && product?.productUrl);

  const rows = [
    ['Price', (p) => <strong className="text-base">{formatPrice(p.price)}</strong>],
    ['Marketplace', (p) => p.marketplace],
    ['Category', (p) => p.category],
    ['Brand', (p) => p.brand || 'See store'],
    ['Rating', (p) => p.rating ? p.rating.toFixed(1) + ' / 5' : 'Not listed'],
    ['Reviews', (p) => p.reviews ? Number(p.reviews).toLocaleString('en-IN') : 'Not listed'],
    ['Audience', (p) => p.audience],
    ['Colour', (p) => p.color || 'See store'],
    ['Pack size', (p) => p.quantity > 1 ? 'Pack of ' + p.quantity : 'Single item'],
  ];

  return (
    <section className="container-wide min-h-[58vh] py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Make a confident choice</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Compare products</h1>
          <p className="mt-1 text-sm text-[#666]">Compare up to four products side by side.</p>
        </div>
        <Link to="/shop" className="text-sm font-semibold text-[#315b4c]">Add products</Link>
      </div>

      {items.length ? (
        <div className="mt-6 overflow-x-auto rounded-xl border border-[#e8e8e8]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#f7f8f7]">
                <th className="w-36 p-3 text-xs font-bold uppercase tracking-wide text-[#666]">Details</th>
                {items.map((product) => (
                  <th key={product.id} className="min-w-44 p-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={'/product/' + product.id} className="text-sm font-semibold leading-5 hover:text-[#315b4c]">{product.name}</Link>
                      <button onClick={() => toggleCompare(product.id)} aria-label="Remove from comparison" className="shrink-0 rounded-full p-1 hover:bg-white"><X size={15}/></button>
                    </div>
                    <Link to={'/product/' + product.id} className="mt-3 block aspect-square max-w-44 overflow-hidden rounded-lg bg-white">
                      <img src={product.image} alt={product.name} className="h-full w-full object-contain" loading="lazy"/>
                    </Link>
                    <Link to={'/product/' + product.id} className="mt-3 inline-flex text-xs font-bold text-[#315b4c]">Product details</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, render]) => (
                <tr key={label} className="border-t border-[#ededed]">
                  <th className="bg-[#fafbfa] p-3 text-xs font-semibold text-[#555]">{label}</th>
                  {items.map((product) => <td key={product.id} className="p-3 text-xs text-[#444]">{render(product)}</td>)}
                </tr>
              ))}
              <tr className="border-t border-[#ededed]">
                <th className="bg-[#fafbfa] p-3 text-xs font-semibold text-[#555]">Buy</th>
                {items.map((product) => {
                  const url = safeMarketplaceUrl(product.productUrl, product.marketplace);
                  return <td key={product.id} className="p-3">{url && <a href={url} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-[#315b4c] px-3 py-2 text-xs font-bold text-white">View on {product.marketplace} <ExternalLink size={12}/></a>}</td>;
                })}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-[#d8dcd8] px-5 py-14 text-center">
          <ArrowLeftRight size={34} className="mx-auto text-[#315b4c]"/>
          <h2 className="mt-3 text-xl font-bold">Nothing to compare yet</h2>
          <p className="mt-1 text-sm text-[#666]">Select Compare on up to four product cards to see them side by side.</p>
          <Link to="/shop" className="btn-primary mt-5">Browse products</Link>
        </div>
      )}
    </section>
  );
}
