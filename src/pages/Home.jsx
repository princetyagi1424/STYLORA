import { Link } from 'react-router-dom';
import { ArrowRight, BadgePercent, CheckCircle2, ShieldCheck, Truck, Wallet } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import SectionHeading from '../components/common/SectionHeading';
import { useCatalog } from '../context/CatalogContext';

export default function Home() {
  const { products, loading, error } = useCatalog();
  const popular = [...products].sort((a,b)=>a.onlinePrice-b.onlinePrice).slice(0,10);
  const women = products.filter(p=>p.audience==='Women').sort((a,b)=>a.onlinePrice-b.onlinePrice).slice(0,5);
  const men = products.filter(p=>p.audience==='Men').sort((a,b)=>a.onlinePrice-b.onlinePrice).slice(0,5);
  return <>
    <Hero/>
    <CategoryTiles/>
    <section className="container-wide pb-8 sm:pb-12">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div><p className="eyebrow">Worth a look</p><h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Budget picks under ₹500</h2><p className="mt-1 text-xs text-[#68716b] sm:text-sm">Useful finds, sorted by price.</p></div>
        <Link to="/deals" className="shrink-0 text-xs font-bold text-[#285b49] sm:text-sm">See all <ArrowRight size={14} className="ml-1 inline"/></Link>
      </div>
      {loading?<p className="py-8 text-sm text-[#666]">Loading products…</p>:error?<p className="py-8 text-sm text-red-700">{error}</p>:<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{popular.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
    </section>
    <section className="container-wide pb-9 sm:pb-12">
      <div className="overflow-hidden rounded-2xl bg-[#214c3b] p-5 text-white sm:p-8">
        <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]">
          <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#c7dfd0]">Shopping made clear</p><h2 className="mt-2 max-w-xl text-2xl font-bold leading-tight sm:text-3xl">Know the price before you place your order.</h2><p className="mt-2 max-w-xl text-xs leading-5 text-white/75 sm:text-sm">Compare online and cash-on-delivery totals, then follow your order updates in one place.</p></div>
          <Link to="/shop" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-[#214c3b]">Explore products <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>
    <section className="container-wide pb-9 sm:pb-12">
      <SectionHeading eyebrow="For her" title="Women's everyday picks" action={<Link to="/shop?audience=Women" className="text-xs font-bold text-[#285b49]">View all →</Link>}/>
      {women.length>0&&<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{women.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
    </section>
    <section className="container-wide pb-9 sm:pb-12">
      <SectionHeading eyebrow="For him" title="Men's everyday picks" action={<Link to="/shop?audience=Men" className="text-xs font-bold text-[#285b49]">View all →</Link>}/>
      {men.length>0&&<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{men.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
    </section>
    <section className="container-wide pb-10 sm:pb-14">
      <div className="grid gap-3 sm:grid-cols-3">
        {[{Icon:Wallet,title:'Clear pricing',desc:'See online and COD prices before checkout.'},{Icon:ShieldCheck,title:'One account',desc:'Keep your order details and updates together.'},{Icon:Truck,title:'Order updates',desc:'Follow the status shared by STYLORA.'}].map(({Icon,title,desc})=><article key={title} className="flex items-start gap-3 rounded-xl border border-[#e7ebe8] bg-white p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf4ef] text-[#285b49]"><Icon size={19}/></span><div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#68716b]">{desc}</p></div></article>)}
      </div>
    </section>
  </>;
}
