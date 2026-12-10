import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';

export default function Hero(){
  const [query,setQuery]=useState('');
  const navigate=useNavigate();
  const {products=[]}=useCatalog();
  const feature=useMemo(()=>products.find(p=>p.image&&p.audience==='Women')||products.find(p=>p.image),[products]);
  const other=useMemo(()=>products.find(p=>p.image&&p.id!==feature?.id),[products,feature]);
  function submit(e){e.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
  return <section className="container-wide pt-3 sm:pt-7">
    <div className="stylora-hero relative isolate overflow-hidden rounded-[24px] sm:rounded-[30px]">
      <div className="relative z-10 grid min-h-[245px] grid-cols-[1.12fr_.88fr] items-center sm:min-h-[430px]">
        <div className="px-4 py-6 sm:px-10 sm:py-12 lg:px-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7eee6] px-2.5 py-1.5 text-[8px] font-extrabold uppercase tracking-[.13em] text-[#315943] sm:px-3 sm:text-[9px]"><Sparkles size={11}/> The everyday edit</span>
          <h1 className="mt-3 text-[30px] font-black leading-[.98] tracking-[-.065em] text-[#202b24] sm:mt-5 sm:text-6xl lg:text-[70px]">Find your<br/><span className="font-serif font-medium italic text-[#47765a]">own style.</span></h1>
          <p className="mt-2 max-w-[220px] text-[10px] leading-[1.55] text-[#657269] sm:mt-4 sm:max-w-sm sm:text-sm sm:leading-6">Good-looking everyday essentials, selected for your style and your budget.</p>
          <Link to="/shop" className="mt-4 inline-flex h-9 items-center gap-2 rounded-full bg-[#234a35] px-4 text-[10px] font-extrabold text-white shadow-sm transition hover:bg-[#173b29] sm:mt-6 sm:h-11 sm:px-5 sm:text-xs">Explore collection <ArrowRight size={14}/></Link>
        </div>
        <div className="relative h-full min-h-[245px] overflow-hidden sm:min-h-[430px]">
          <div className="absolute inset-y-5 right-2 w-[88%] rounded-[48%_48%_18px_18px] bg-[#dfe8dc] sm:inset-y-8 sm:right-8 sm:w-[78%]"/>
          {feature?.image&&<img src={feature.image} alt={feature.name} className="absolute inset-y-5 right-2 h-[88%] w-[88%] object-contain drop-shadow-[0_14px_14px_rgba(30,50,35,.12)] sm:inset-y-8 sm:right-8 sm:h-[82%] sm:w-[78%]" loading="lazy"/>}
          {other?.image&&<div className="absolute bottom-3 left-0 h-[28%] w-[43%] overflow-hidden rounded-xl border-[3px] border-white bg-white shadow-lg sm:bottom-9 sm:left-2 sm:h-[30%] sm:w-[36%] sm:rounded-2xl sm:border-[6px]"><img src={other.image} alt={other.name} className="h-full w-full object-contain" loading="lazy"/></div>}
          <span className="absolute right-2 top-4 rounded-full bg-[#f0b7a4] px-2.5 py-1 text-[8px] font-black text-[#633e32] sm:right-8 sm:top-9 sm:px-3 sm:py-1.5 sm:text-[10px]">STYLE, SIMPLIFIED</span>
        </div>
      </div>
      <div className="border-t border-[#dce4da] bg-white/70 px-4 py-2.5 sm:px-10 sm:py-3"><form onSubmit={submit} className="flex h-10 items-center gap-2 rounded-full border border-[#e4e8e2] bg-white px-3 sm:mx-auto sm:h-12 sm:max-w-[560px] sm:px-4"><Search size={15} className="shrink-0 text-[#718176]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[11px] outline-none sm:text-sm" placeholder="Search clothes, bags, shoes..." aria-label="Search products"/><button type="submit" className="rounded-full bg-[#234a35] px-3 py-2 text-[9px] font-bold text-white sm:px-4 sm:text-[11px]">Search</button></form></div>
    </div>
  </section>;
}