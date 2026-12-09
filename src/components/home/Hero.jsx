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
  function submit(event){event.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
  return <section className="container-wide pt-3 sm:pt-7">
    <div className="stylora-hero relative isolate overflow-hidden rounded-[26px]">
      <div className="relative grid min-h-[390px] items-center md:min-h-[500px] md:grid-cols-[1.02fr_.98fr]">
        <div className="relative z-10 px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9c8c0] bg-[#fffaf5] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.17em] text-[#75494a]"><Sparkles size={12}/> The campus & everyday edit</span>
          <h1 className="mt-5 max-w-[580px] text-[43px] font-black leading-[.98] tracking-[-.065em] text-[#211d1b] sm:text-6xl lg:text-[72px]">Style that feels<br/><span className="font-serif font-medium italic tracking-[-.055em] text-[#875d57]">like you.</span></h1>
          <p className="mt-4 max-w-[390px] text-[13px] leading-6 text-[#6d625c] sm:text-[15px]">Good-looking essentials, student-friendly prices. Find your next favourite without the endless scroll.</p>
          <form onSubmit={submit} className="mt-6 flex h-[52px] max-w-[460px] items-center gap-2 rounded-full border border-[#e5dcd5] bg-white p-1.5 pl-4 shadow-[0_8px_28px_rgba(57,39,31,.07)]">
            <Search size={17} className="shrink-0 text-[#887a72]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm" placeholder="Search tees, bags, shoes..." aria-label="Search products"/><button className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#292321] px-4 text-[11px] font-bold text-white sm:px-5">Search <ArrowRight size={14}/></button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-2"><span className="mr-1 text-[9px] font-extrabold uppercase tracking-[.15em] text-[#8c7b72]">Shop by budget</span>{[199,299,499,999].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full border border-[#e1d4cc] bg-[#fffaf5] px-3 py-1.5 text-[10px] font-bold text-[#5b4942] transition hover:border-[#875d57] hover:bg-white">Under ₹{n}</Link>)}</div>
        </div>
        <div className="mobile-hero-art grid grid-cols-2 gap-2 px-5 pb-5 md:hidden">{feature?.image&&<div className="h-36 overflow-hidden rounded-2xl bg-[#e8dcd4]"><img src={feature.image} alt={feature.name} className="h-full w-full object-cover" loading="lazy"/></div>}{second?.image&&<div className="mt-5 h-36 overflow-hidden rounded-2xl bg-[#e8dcd4]"><img src={second.image} alt={second.name} className="h-full w-full object-cover" loading="lazy"/></div>}</div>\n        <div className="hero-art relative hidden h-full min-h-[500px] md:block">
          <div className="absolute inset-y-7 right-8 w-[72%] overflow-hidden rounded-[48%_48%_8px_8px] bg-[#e7d9d0]">
            {feature?.image&&<img src={feature.image} alt={feature.name} className="h-full w-full object-cover" onError={e=>{e.currentTarget.style.display='none'}}/>}
          </div>
          {second?.image&&<div className="absolute bottom-8 left-2 h-48 w-36 overflow-hidden rounded-2xl border-[7px] border-[#f7f0e9] bg-white shadow-xl lg:h-56 lg:w-44"><img src={second.image} alt={second.name} className="h-full w-full object-cover" loading="lazy"/></div>}
          <div className="absolute bottom-12 right-7 rounded-2xl bg-white px-4 py-3 shadow-lg"><p className="text-[9px] font-bold uppercase tracking-[.15em] text-[#917e74]">A smarter way to shop</p><p className="mt-1 text-sm font-extrabold text-[#292321]">Less spend. More style.</p></div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-[#e8ddd5] bg-[#fffaf5]/80 px-3 py-3 sm:px-8">
        {[['Curated finds','Everyday essentials'],['Budget picks','Prices made clear'],['One place','Your saved styles']].map(([a,b])=><div key={a} className="border-r border-[#e8ddd5] px-2 last:border-0 sm:px-5"><p className="text-[10px] font-extrabold text-[#41332d] sm:text-xs">{a}</p><p className="mt-0.5 text-[9px] text-[#887a72] sm:text-[10px]">{b}</p></div>)}
      </div>
    </div>
  </section>;
}