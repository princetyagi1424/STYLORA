import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';

export default function Hero() {
  const [query,setQuery]=useState('');
  const navigate=useNavigate();
  const {products=[]}=useCatalog();
  const feature=useMemo(()=>products.find(p=>p.image&&p.audience==='Women')||products.find(p=>p.image),[products]);
  const second=useMemo(()=>products.find(p=>p.image&&p.audience==='Men')||products.find(p=>p.image&&p.id!==feature?.id),[products,feature]);
  const third=useMemo(()=>products.find(p=>p.image&&p.id!==feature?.id&&p.id!==second?.id),[products,feature,second]);
  function submit(event){event.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
  return <section className="container-wide pt-2 sm:pt-7">
    <div className="mobile-market-hero relative isolate overflow-hidden rounded-[22px] md:hidden">
      <div className="relative z-10 max-w-[72%] px-4 py-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[.14em] text-white"><Sparkles size={10}/> The everyday edit</span>
        <h1 className="mt-3 text-[34px] font-black leading-[.98] tracking-[-.06em] text-white">Good finds.<br/><span className="font-serif font-medium italic text-[#f0d5c8]">Better prices.</span></h1>
        <p className="mt-2 max-w-[220px] text-[10px] leading-4 text-white/75">Everyday fashion, campus essentials and little upgrades.</p>
        <Link to="/shop" className="mt-4 inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-[10px] font-extrabold text-[#332724]">Explore collection <ArrowRight size={13}/></Link>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-[43%] items-center justify-center">
        {feature?.image&&<img src={feature.image} alt={feature.name} className="absolute right-2 top-4 h-[72%] w-[72%] rounded-[42%_42%_15px_15px] object-cover shadow-xl" loading="lazy"/>}
        {second?.image&&<img src={second.image} alt={second.name} className="absolute bottom-3 left-0 h-[43%] w-[52%] rounded-xl border-2 border-[#3d302d] bg-white object-contain shadow-lg" loading="lazy"/>}
        {third?.image&&<img src={third.image} alt={third.name} className="absolute bottom-5 right-1 h-[31%] w-[39%] rounded-xl border-2 border-[#3d302d] bg-white object-contain shadow-lg" loading="lazy"/>}
      </div>
      <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/10"/>
      <div className="absolute -bottom-20 right-16 h-40 w-40 rounded-full border border-white/10"/>
    </div>
    <div className="hidden overflow-hidden rounded-[26px] border border-[#eee2d9] bg-[linear-gradient(115deg,#f2e9e1_0%,#f8f2ec_58%,#e9d9d0_100%)] md:block">
      <div className="relative grid min-h-[500px] items-center md:grid-cols-[1.02fr_.98fr]">
        <div className="relative z-10 px-10 py-12 lg:px-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9c8c0] bg-[#fffaf5] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.17em] text-[#75494a]"><Sparkles size={12}/> The campus & everyday edit</span>
          <h1 className="mt-5 max-w-[580px] text-6xl font-black leading-[.98] tracking-[-.065em] text-[#211d1b] lg:text-[72px]">Style that feels<br/><span className="font-serif font-medium italic tracking-[-.055em] text-[#875d57]">like you.</span></h1>
          <p className="mt-4 max-w-[390px] text-[15px] leading-6 text-[#6d625c]">Good-looking essentials, student-friendly prices. Find your next favourite without the endless scroll.</p>
          <form onSubmit={submit} className="mt-6 flex h-[52px] max-w-[460px] items-center gap-2 rounded-full border border-[#e5dcd5] bg-white p-1.5 pl-4 shadow-[0_8px_28px_rgba(57,39,31,.07)]">
            <Search size={17} className="shrink-0 text-[#887a72]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="Search tees, bags, shoes..." aria-label="Search products"/><button className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#292321] px-5 text-[11px] font-bold text-white">Search <ArrowRight size={14}/></button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-2"><span className="mr-1 text-[9px] font-extrabold uppercase tracking-[.15em] text-[#8c7b72]">Shop by budget</span>{[199,299,499,999].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full border border-[#e1d4cc] bg-[#fffaf5] px-3 py-1.5 text-[10px] font-bold text-[#5b4942]">Under ₹{n}</Link>)}</div>
        </div>
        <div className="hero-art relative h-full min-h-[500px]">
          <div className="absolute inset-y-7 right-8 w-[72%] overflow-hidden rounded-[48%_48%_8px_8px] bg-[#e7d9d0]">{feature?.image&&<img src={feature.image} alt={feature.name} className="h-full w-full object-cover" loading="lazy"/>}</div>
          {second?.image&&<div className="absolute bottom-8 left-2 h-56 w-44 overflow-hidden rounded-2xl border-[7px] border-[#f7f0e9] bg-white shadow-xl"><img src={second.image} alt={second.name} className="h-full w-full object-cover" loading="lazy"/></div>}
          <div className="absolute bottom-12 right-7 rounded-2xl bg-white px-4 py-3 shadow-lg"><p className="text-[9px] font-bold uppercase tracking-[.15em] text-[#917e74]">A smarter way to shop</p><p className="mt-1 text-sm font-extrabold text-[#292321]">Less spend. More style.</p></div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-[#e8ddd5] bg-[#fffaf5]/80 px-8 py-3">{[['Curated finds','Everyday essentials'],['Budget picks','Prices made clear'],['One place','Your saved styles']].map(([a,b])=><div key={a} className="border-r border-[#e8ddd5] px-5 last:border-0"><p className="text-xs font-extrabold text-[#41332d]">{a}</p><p className="mt-0.5 text-[10px] text-[#887a72]">{b}</p></div>)}</div>
    </div>
  </section>;
}