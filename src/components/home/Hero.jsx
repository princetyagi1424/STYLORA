import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [query,setQuery]=useState('');
  const navigate=useNavigate();
  function submit(event){event.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
  return <section className="container-wide pt-4 sm:pt-7">
    <div className="relative overflow-hidden rounded-2xl bg-[#f0f5f1] px-4 py-7 sm:px-8 sm:py-10 lg:px-12">
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[32px] border-white/45 sm:right-8 sm:top-[-130px] sm:h-[390px] sm:w-[390px]"/>
      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-[#285b49]">Smart picks for everyday life</span>
        <h1 className="mt-4 max-w-xl text-[32px] font-extrabold leading-[1.08] tracking-[-.04em] text-[#202923] sm:text-5xl">Find more.<br className="hidden sm:block"/> Spend less.</h1>
        <p className="mt-3 max-w-lg text-sm leading-6 text-[#5f6c63] sm:text-base">Fashion, bags, footwear and daily essentials — easy to browse, simple to compare.</p>
        <form onSubmit={submit} className="mt-6 flex h-12 max-w-xl items-center gap-2 rounded-xl border border-[#e0e8e1] bg-white p-1.5 pl-3 shadow-sm sm:h-14">
          <Search size={19} className="shrink-0 text-[#758078]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm" placeholder="Search t-shirts, jeans, bags..." aria-label="Search products"/><button className="flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#285b49] px-3 text-xs font-bold text-white sm:h-10 sm:px-5 sm:text-sm">Search <ArrowRight size={14}/></button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-2"><span className="mr-1 text-[11px] font-semibold text-[#647067]">Popular budgets</span>{[199,299,499,999].map(amount=><Link key={amount} to={'/shop?max='+amount} className="rounded-full border border-[#dce6de] bg-white/80 px-3 py-1.5 text-[11px] font-bold text-[#3d5144] hover:bg-white">Under ₹{amount}</Link>)}</div>
      </div>
      <div className="relative mt-7 grid grid-cols-3 gap-2 border-t border-[#dce6de] pt-4 sm:mt-8 sm:max-w-xl sm:gap-4">
        {[['Clear prices','No hidden surprises'],['Easy discovery','Simple categories'],['Order updates','One account']].map(([a,b])=><div key={a}><p className="text-[11px] font-bold text-[#2c4937] sm:text-xs">{a}</p><p className="mt-1 text-[9px] leading-4 text-[#748077] sm:text-[11px]">{b}</p></div>)}
      </div>
    </div>
  </section>;
}
