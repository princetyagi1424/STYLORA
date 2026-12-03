import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/common/ProductCard';

export default function Deals() {
  const deals = [...products].filter((item) => item.image && item.productUrl && item.price <= 500).sort((a, b) => a.price - b.price);
  return (
    <section className="container-wide py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Budget shopping</p>
      <h1 className="mt-2 text-3xl font-bold">Products under ₹500</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#666]">Affordable picks across clothing, bags, footwear and everyday essentials. Confirm the final price on the original store.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{deals.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
      <div className="mt-9 rounded-xl bg-[#f5f7f5] p-5">
        <h2 className="text-lg font-bold">Want to build an outfit within your budget?</h2>
        <p className="mt-1 text-sm text-[#666]">The Smart Stylist suggests two-piece outfits based on your budget.</p>
        <Link to="/stylist" className="btn-primary mt-4">Build my outfit</Link>
      </div>
    </section>
  );
}
