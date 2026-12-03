import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import BudgetCallout from '../components/home/BudgetCallout';
import ProductCard from '../components/common/ProductCard';
import SectionHeading from '../components/common/SectionHeading';
import { products, outfitCombos } from '../data/products';
import { formatPrice } from '../utils/format';

export default function Home() {
  const visibleProducts = products.filter((product) => product.image && product.productUrl);
  const popular = [...visibleProducts].sort((a, b) => a.price - b.price).slice(0, 10);

  return (
    <>
      <Hero/>
      <CategoryTiles/>

      <section className="container-wide pb-9 sm:pb-12">
        <SectionHeading eyebrow="Budget finds" title="Popular products at low prices" description="Real product photos and direct links to original marketplace listings." action={<Link to="/shop" className="text-sm font-bold text-[#315b4c]">View all {visibleProducts.length} products →</Link>}/>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {popular.map((product) => <ProductCard key={product.id} product={product}/>)}
        </div>
      </section>

      <BudgetCallout/>

      <section className="container-wide py-9 sm:py-12">
        <SectionHeading eyebrow="Ready combinations" title="Outfit combinations for your budget" description="Simple product combinations. Shipping and checkout charges may be extra." action={<Link to="/stylist" className="text-sm font-bold text-[#315b4c]">Build your own outfit →</Link>}/>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {outfitCombos.map((combo) => {
            const items = combo.productIds.map((id) => visibleProducts.find((product) => product.id === id)).filter(Boolean);
            const total = items.reduce((sum, item) => sum + item.price, 0);
            if (!items.length) return null;
            return (
              <article key={combo.id} className="rounded-lg border border-[#e8e8e8] bg-white p-4">
                <p className="text-xs font-bold text-[#315b4c]">{combo.badge}</p>
                <h3 className="mt-2 text-base font-bold">{combo.title}</h3>
                <p className="mt-1 text-xs text-[#666]">{combo.note}</p>
                <div className="mt-3 space-y-2">{items.map((item) => <div key={item.id} className="flex justify-between gap-3 text-xs"><span className="min-w-0 truncate">{item.name}</span><strong>{formatPrice(item.price)}</strong></div>)}</div>
                <div className="mt-3 flex items-center justify-between border-t border-[#eee] pt-3"><span className="text-xs text-[#666]">Listed total</span><strong className="text-lg">{formatPrice(total)}</strong></div>
                <Link to="/shop" className="mt-3 inline-flex text-xs font-bold text-[#315b4c]">View products →</Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
