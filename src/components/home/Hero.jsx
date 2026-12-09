import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';

export default function Hero() {
  const [query,setQuery]=useState('');
  const navigate=useNavigate();
  const {products=[]}=useCatalog();
  const feature=products.find(p=>p.image&&p.audience==='Women')||products.find(p=>p.image);
  const second=products.find(p=>p.image&&p.audience==='Men')||products.find(p=>p.image&&p.id!==feature?.id);
  function submit(event){event.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
  return <section className="container-wide pt-3 sm:pt-6">
    <div className="relative isolate overflow-hidden rounded-[22px] bg-[#e9eee8]">
      <div className="grid min-h-[440px] items-center md:grid-cols-[1.05fr_.95fr] md:min-h-[500px]">
        <div className="relative z-10 px-5 py-8 sm:px-9 sm:py-12 lg:px-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#cbd8cd] bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-[#315b4c]"><Sparkles size={12}/> The everyday edit</div>
          <h1 className="mt-5 max-w-[560px] text-[42px] font-black leading-[.99] tracking-[-.055em] text-[#1c2a22] sm:text-6xl lg:text-[68px]">Good finds.<br/><span className="font-serif font-medium italic tracking-[-.06em] text-[#547360]">Better prices.</span></h1>
          <p className="mt-5 max-w-md text-[13px] leading-6 text-[#59685e] sm:text-[15px]">Discover everyday fashion, accessories and essentials. Compare clear prices and shop without the clutter.</p>
          <form onSubmit={submit} className="mt-6 flex h-[52px] max-w-[470px] items-center gap-2 rounded-xl border border-[#d8e0d8] bg-white p-1.5 pl-4 shadow-[0_8px_24px_rgba(31,54,38,.06)]">
            <Search size={18} className="shrink-0 text-[#738077]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm" placeholder="What are you looking for?" aria-label="Search products"/><button className="flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#244b3b] px-4 text-xs font-bold text-white transition hover:bg-[#183b2d] sm:px-5">Search <ArrowRight size={14}/></button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2"><span className="self-center pr-1 text-[10px] font-bold uppercase tracking-wider text-[#718075]">Shop by budget</span>{[199,299,499,999].map(amount=><Link key={amount} to={'/shop?max='+amount} className="rounded-full border border-[#cad7cc] bg-white/70 px-3 py-1.5 text-[10px] font-bold text-[#385644] transition hover:bg-white">Under ₹{amount}</Link>)}</div>
        </div>
        <div className="relative hidden h-full min-h-[500px] md:block">
          <div className="absolute inset-y-0 right-0 w-[88%] overflow-hidden rounded-l-[48%] bg-[#d7e0d5]">
            {feature?.image&&<img src={feature.image} alt={feature.name} className="h-full w-full object-cover object-center" onError={e=>{e.currentTarget.style.display='none'}}/>}
          </div>
          {second?.image&&<div className="absolute bottom-8 left-0 h-44 w-36 overflow-hidden rounded-2xl border-[6px] border-[#e9eee8] bg-white shadow-xl lg:h-52 lg:w-44"><img src={second.image} alt={second.name} className="h-full w-full object-cover" loading="lazy"/></div>}
          <div className="absolute bottom-10 right-7 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur"><p className="text-[9px] font-bold uppercase tracking-[.15em] text-[#718075]">A little less spend</p><p className="mt-1 text-sm font-extrabold text-[#244b3b]">A lot more style.</p></div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-[#d4ddd4] bg-white/45 px-4 py-3 sm:px-8">
        {[['Curated picks','Made easy'],['Clear totals','Before checkout'],['Order updates','In one place']].map(([a,b])=><div key={a} className="border-r border-[#d4ddd4] px-2 last:border-0 sm:px-5"><p className="text-[10px] font-extrabold text-[#294b38] sm:text-xs">{a}</p><p className="mt-0.5 text-[9px] text-[#758077] sm:text-[10px]">{b}</p></div>)}
      </div>
    </div>
  </section>;
}
