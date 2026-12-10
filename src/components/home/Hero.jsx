import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, Camera } from 'lucide-react';

export default function Hero(){
 const [query,setQuery]=useState('');
 const navigate=useNavigate();
 function submit(e){e.preventDefault();if(query.trim())navigate('/shop?q='+encodeURIComponent(query.trim()));}
 return <section className="container-wide bg-white pt-3 sm:pt-5">
  <form onSubmit={submit} className="flex h-[48px] items-center gap-2 rounded-xl border border-[#dedede] bg-white px-3 sm:h-[52px] sm:rounded-2xl sm:px-4">
   <Search size={19} className="shrink-0 text-[#666]"/>
   <input value={query} onChange={e=>setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-[#222] outline-none sm:text-sm" placeholder="Search for products, brands and more" aria-label="Search products"/>
   <button type="button" aria-label="Voice search" className="grid h-9 w-8 place-items-center text-[#9b3971]"><Mic size={19}/></button>
   <button type="button" aria-label="Visual search" className="grid h-9 w-8 place-items-center text-[#9b3971]"><Camera size={19}/></button>
   <button type="submit" className="sr-only">Search</button>
  </form>
 </section>;
}