import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, Camera, Sparkles } from 'lucide-react';

export default function Hero(){
 const [query,setQuery]=useState('');
 const navigate=useNavigate();
 function submit(e){e.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
 return <section className="container-wide pt-3 sm:pt-5">
  <div className="flex items-center justify-between gap-3 pb-3 sm:pb-4">
   <div><p className="text-[12px] text-[#666] sm:text-sm">Hello,</p><h1 className="text-[19px] font-bold leading-6 tracking-tight text-[#222] sm:text-2xl">Let’s shop!</h1></div>
   <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f5f5f5] text-[#555]"><Sparkles size={19}/></span>
  </div>
  <form onSubmit={submit} className="flex h-[48px] items-center gap-2 rounded-xl border border-[#d8d8d8] bg-white px-3 shadow-sm sm:h-[52px] sm:rounded-2xl sm:px-4">
   <Search size={19} className="shrink-0 text-[#777]"/>
   <input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-[#222] outline-none sm:text-sm" placeholder="Search by keyword or product name" aria-label="Search products"/>
   <button type="button" aria-label="Voice search" className="grid h-9 w-8 place-items-center text-[#777]"><Mic size={19}/></button>
   <button type="button" aria-label="Visual search" className="grid h-9 w-8 place-items-center text-[#777]"><Camera size={19}/></button>
   <button type="submit" className="sr-only">Search</button>
  </form>
 </section>;
}