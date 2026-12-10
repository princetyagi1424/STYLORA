import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Wallet, Tags, Sparkles } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import { useCatalog } from '../context/CatalogContext';

function ProductSection({eyebrow,title,description,products,href='/shop',loading,error}){
  return <section className="container-wide pb-8 sm:pb-12">
    <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5"><div><p className="eyebrow">{eyebrow}</p><h2 className="mt-1 text-xl font-extrabold tracking-[-.04em] text-[#202b24] sm:text-3xl">{title}</h2>{description&&<p className="mt-1 text-[10px] text-[#78847b] sm:text-xs">{description}</p>}</div><Link to={href} className="shrink-0 rounded-full border border-[#dce5dc] bg-white px-3 py-2 text-[9px] font-bold text-[#315943] sm:px-4 sm:text-xs">View all <ArrowRight size={12} className="ml-1 inline"/></Link></div>
    {loading?<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="aspect-[.78] animate-pulse rounded-2xl bg-[#e9eee8]"/>)}</div>:error?<p className="rounded-xl bg-[#fff5f2] p-4 text-xs text-[#a33b2f]">{error}</p>:products.length?<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="py-6 text-xs text-[#78847b]">New picks are coming soon.</p>}
  </section>;
}
function Benefits(){
 const items=[{Icon:BadgeCheck,title:'Clear prices',sub:'No hidden surprises'},{Icon:Wallet,title:'COD details',sub:'Shown before checkout'},{Icon:Tags,title:'Compare picks',sub:'Choose with confidence'}];
 return <section className="container-wide py-4 sm:py-6"><div className="grid grid-cols-3 divide-x divide-[#e4eae2] rounded-2xl border border-[#e4eae2] bg-white px-1 py-3 sm:px-4 sm:py-4">{items.map(({Icon,title,sub})=><div key={title} className="flex min-w-0 flex-col items-center gap-1 text-center sm:flex-row sm:gap-3 sm:px-3 sm:text-left"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#edf3ec] text-[#47765a] sm:h-10 sm:w-10"><Icon size={16}/></span><span><b className="block text-[9px] font-extrabold text-[#29372e] sm:text-xs">{title}</b><small className="hidden text-[9px] text-[#89948c] sm:block">{sub}</small></span></div>)}</div></section>;
}
function BudgetEdit(){
 return <section className="container-wide pb-8 sm:pb-12"><div className="budget-banner relative overflow-hidden rounded-[22px] p-4 text-white sm:rounded-[28px] sm:p-8"><div className="relative z-10 flex items-center justify-between gap-3"><div><p className="text-[8px] font-extrabold uppercase tracking-[.17em] text-[#c9dec9] sm:text-[10px]">The smart spend edit</p><h2 className="mt-1 text-xl font-black tracking-[-.04em] sm:text-3xl">Looks under ₹500.</h2><p className="mt-1 text-[9px] text-white/75 sm:text-xs">Small prices. Big everyday energy.</p></div><Link to="/deals" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f0b7a4] text-[#29372e] sm:h-12 sm:w-12"><ArrowRight size={18}/></Link></div><div className="relative z-10 mt-4 flex flex-wrap gap-2">{[199,299,499,999].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[9px] font-bold text-white transition hover:bg-white hover:text-[#234a35] sm:px-4 sm:py-2 sm:text-[11px]">Under ₹{n}</Link>)}</div><span className="pointer-events-none absolute -right-8 -top-16 h-44 w-44 rounded-full border border-white/10 sm:h-64 sm:w-64"/><span className="pointer-events-none absolute -bottom-24 right-24 h-44 w-44 rounded-full border border-white/10"/></div></section>;
}
export default function Home(){
 const {products=[],loading,error}=useCatalog();
 const budget=products.filter(p=>Number(p.onlinePrice??p.price)<=500).sort((a,b)=>(a.onlinePrice??a.price)-(b.onlinePrice??b.price)).slice(0,4);
 const trending=[...products].sort((a,b)=>(b.rating||0)-(a.rating||0)).slice(0,4);
 const women=products.filter(p=>p.audience==='Women').slice(0,4);
 const men=products.filter(p=>p.audience==='Men').slice(0,4);
 return <div className="home-editorial">
  <Hero/>
  <Benefits/>
  <CategoryTiles/>
  <BudgetEdit/>
  <ProductSection eyebrow="Trending now" title="Popular picks" description="Products shoppers are exploring." products={trending} loading={loading} error={error}/>
  <ProductSection eyebrow="Easy on your wallet" title="Under ₹500" description="Useful everyday finds within your budget." products={budget} href="/deals" loading={loading} error={error}/>
  {women.length>0&&<ProductSection eyebrow="The women's edit" title="Made for her" products={women} href="/shop?audience=Women" loading={loading}/>}
  {men.length>0&&<ProductSection eyebrow="The men's edit" title="Made for him" products={men} href="/shop?audience=Men" loading={loading}/>}
  <section className="container-wide pb-9 sm:pb-14"><Link to="/stylist" className="flex items-center justify-between gap-3 rounded-[22px] border border-[#dfe8de] bg-[#edf3ec] p-4 sm:p-6"><span className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#47765a]"><Sparkles size={18}/></span><span><b className="block text-xs font-extrabold text-[#29372e] sm:text-sm">Need help styling a look?</b><small className="mt-1 block text-[10px] text-[#78847b] sm:text-xs">Build an outfit around your budget and taste.</small></span></span><ArrowRight size={18} className="shrink-0 text-[#47765a]"/></Link></section>
 </div>;
}