import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import BudgetCallout from '../components/home/BudgetCallout';
import ProductCard from '../components/common/ProductCard';
import SectionHeading from '../components/common/SectionHeading';
import { useCatalog } from '../context/CatalogContext';

export default function Home() {
  const { products, loading, error } = useCatalog();
  const popular = [...products].sort((a,b)=>a.onlinePrice-b.onlinePrice).slice(0,10);
  return <>
    <Hero/>
    <CategoryTiles/>
    <section className="container-wide pb-9 sm:pb-12">
      <SectionHeading eyebrow="Budget finds" title="Popular products at low prices" description="Browse genuine product photos and order directly through STYLORA." action={<Link to="/shop" className="text-sm font-bold text-[#315b4c]">View all products →</Link>}/>
      {loading?<p className="py-8 text-sm text-[#666]">Loading products…</p>:error?<p className="py-8 text-sm text-red-700">{error}</p>:<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{popular.map((product)=><ProductCard key={product.id} product={product}/>)}</div>}
    </section>
    <BudgetCallout/>
    <section className="container-wide py-9 sm:py-12">
      <SectionHeading eyebrow="Simple shopping" title="One place for your orders" description="Add products, choose COD or online payment, and follow updates from your account."/>
      <div className="grid gap-3 sm:grid-cols-3">
        {[['1','Choose products','Browse the catalogue and add items to your cart.'],['2','Place an order','Enter your delivery address and choose your payment option.'],['3','Track your order','STYLORA arranges the purchase and shares order updates.']].map(([n,title,desc])=><article key={n} className="rounded-xl border border-[#e8e8e8] bg-white p-4"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#edf4f0] text-sm font-bold text-[#315b4c]">{n}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#666]">{desc}</p></article>)}
      </div>
      <div className="mt-5"><Link to="/shop" className="btn-primary">Start shopping</Link></div>
    </section>
  </>;
}
