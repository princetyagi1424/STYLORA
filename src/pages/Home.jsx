import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Wallet, Tags, Sparkles, ChevronRight } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import { useCatalog } from '../context/CatalogContext';

function Benefits(){
 const items=[{Icon:BadgeCheck,title:'Easy returns'},{Icon:Wallet,title:'COD details'},{Icon:Tags,title:'Price comparison'}];
 return <section className="container-wide pt-3 pb-2 sm:pt-5"><div className="grid grid-cols-3 divide-x divide-[#ededed] rounded-xl border border-[#eeeeee] bg-white py-3">{items.map(({Icon,title})=><div key={title} className="flex min-w-0 flex-col items-center gap-1.5 px-1 text-center"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#f7f1f5] text-[#9b3971]"><Icon size={16}/></span><b className="text-[9px] font-bold text-[#333] sm:text-xs">{title}</b></div>)}</div></section>;
}
function QuickLinks(){
 return <section className="container-wide pb-4 pt-2 sm:pb-7"><div className="flex gap-2 overflow-x-auto hide-scrollbar">{[{label:'Under ₹199',to:'/shop?max=199'},{label:'Under ₹299',to:'/shop?max=299'},{label:'Under ₹499',to:'/shop?max=499'},{label:'New arrivals',to:'/shop?sort=newest'},{label:'Best deals',to:'/deals'}].map(x=><Link key={x.label} to={x.to} className="shrink-0 rounded-full border border-[#e8e8e8] bg-white px-3.5 py-2 text-[10px] font-semibold text-[#444] hover:border-[#9b3971] hover:text-[#9b3971] sm:text-xs">{x.label}</Link>)}</div></section>;
}
function ProductSection({eyebrow,title,description,products,href='/shop',loading,error}){
 return <section className="container-wide pb-7 sm:pb-11">
  <div className="mb-3 flex items-end justify-between gap-3"><div><p className="eyebrow">{eyebrow}</p><h2 className="mt-1 text-[17px] font-extrabold tracking-tight text-[#222] sm:text-2xl">{title}</h2>{description&&<p className="mt-1 text-[10px] text-[#777] sm:text-xs">{description}</p>}</div><Link to={href} className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#9b3971] sm:text-xs">View all <ChevronRight size={14}/></Link></div>
  {loading?<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="aspect-[.78] animate-pulse rounded-xl bg-[#f4f4f4]"/> )}</div>:error?<p className="rounded-xl border border-[#eee] bg-white p-4 text-xs text-[#a33b2f]">{error}</p>:products.length?<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="py-6 text-xs text-[#777]">New picks are coming soon.</p>}
 </section>;
}
function BudgetSpotlight(){
 return <section className="container-wide pb-7 sm:pb-10"><div className="flex items-center justify-between gap-3 rounded-xl border border-[#eee] bg-white p-3.5 sm:p-5"><div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[.13em] text-[#999]">Smart shopping</p><h2 className="mt-1 text-[16px] font-extrabold text-[#222] sm:text-xl">Looks under ₹500</h2><p className="mt-0.5 text-[10px] text-[#777] sm:text-xs">Everyday picks at sensible prices</p><div className="mt-3 flex flex-wrap gap-1.5">{[199,299,499].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full bg-[#f8f0f5] px-2.5 py-1.5 text-[9px] font-bold text-[#9b3971]">Under ₹{n}</Link>)}</div></div><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f8f0f5] text-[#9b3971] sm:h-16 sm:w-16"><Tags size={22}/></span></div></section>;
}
export default function Home(){
 const {products=[],loading,error}=useCatalog();
 const budget=products.filter(p=>Number(p.onlinePrice??p.price)<=500).sort((a,b)=>Number(a.onlinePrice??a.price)-Number(b.onlinePrice??b.price)).slice(0,4);
 const trending=[...products].sort((a,b)=>(Number(b.rating)||0)-(Number(a.rating)||0)).slice(0,4);
 const women=products.filter(p=>p.audience==='Women').slice(0,4);
 const men=products.filter(p=>p.audience==='Men').slice(0,4);
 return <div className="home-marketplace bg-white">
  <Hero/>
  <Benefits/>
  <CategoryTiles/>
  <QuickLinks/>
  <ProductSection eyebrow="Popular choices" title="Trending now" description="Discover products people are exploring." products={trending} loading={loading} error={error}/>
  <BudgetSpotlight/>
  <ProductSection eyebrow="Good finds, better prices" title="Under ₹500" products={budget} href="/deals" loading={loading}/>
  {women.length>0&&<ProductSection eyebrow="Women's collection" title="Popular in women" products={women} href="/shop?audience=Women" loading={loading}/>}
  {men.length>0&&<ProductSection eyebrow="Men's collection" title="Popular in men" products={men} href="/shop?audience=Men" loading={loading}/>}
  <section className="container-wide pb-8 sm:pb-12"><Link to="/stylist" className="flex items-center justify-between gap-3 rounded-xl border border-[#eee] bg-white p-4"><span className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f8f0f5] text-[#9b3971]"><Sparkles size={18}/></span><span><b className="block text-xs font-extrabold text-[#222]">Build an outfit</b><small className="mt-1 block text-[10px] text-[#777]">Find a look that fits your style and budget.</small></span></span><ArrowRight size={17} className="text-[#9b3971]"/></Link></section>
 </div>;
}