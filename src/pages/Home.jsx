import { Link } from 'react-router-dom';
import { BadgeCheck, Wallet, Tags, ArrowRight, Sparkles, RotateCcw, Truck, Tag } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import { useCatalog } from '../context/CatalogContext';

function ServiceStrip(){
 const items=[{Icon:RotateCcw,title:'Easy returns',color:'#9b267e'},{Icon:Wallet,title:'Cash on delivery',color:'#2766b2'},{Icon:Tag,title:'Budget prices',color:'#d18a18'}];
 return <section className="container-wide pt-3"><div className="grid grid-cols-3 divide-x divide-[#ededed] rounded-xl border border-[#ededed] bg-white py-3">{items.map(({Icon,title,color})=><div key={title} className="flex min-w-0 flex-col items-center justify-center gap-1.5 px-1 text-center sm:flex-row sm:gap-2"><Icon size={19} style={{color}}/><span className="text-[9px] font-semibold leading-tight text-[#333] sm:text-xs">{title}</span></div>)}</div></section>;
}
function BudgetLinks(){
 return <section className="container-wide pt-4"><div className="flex items-center justify-between"><h2 className="text-[14px] font-bold text-[#222] sm:text-lg">Shop within your budget</h2><Link to="/deals" className="text-[10px] font-semibold text-[#2874c8] sm:text-xs">View all</Link></div><div className="hide-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">{[199,299,499,999].map(n=><Link key={n} to={'/shop?max='+n} className="shrink-0 rounded-full border border-[#e4e4e4] bg-white px-4 py-2 text-[10px] font-semibold text-[#333] sm:text-xs">Under ₹{n}</Link>)}</div></section>;
}
function ProductSection({eyebrow,title,description,products,href='/shop',loading,error}){
 return <section className="container-wide pb-7 pt-5 sm:pb-10 sm:pt-8">
  <div className="mb-3 flex items-end justify-between gap-3"><div><p className="text-[9px] font-semibold uppercase tracking-[.12em] text-[#888]">{eyebrow}</p><h2 className="mt-1 text-[17px] font-bold tracking-tight text-[#222] sm:text-2xl">{title}</h2>{description&&<p className="mt-0.5 text-[10px] text-[#777] sm:text-xs">{description}</p>}</div><Link to={href} className="shrink-0 text-[10px] font-semibold text-[#2874c8] sm:text-xs">See all <ArrowRight size={12} className="ml-1 inline"/></Link></div>
  {loading?<div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="aspect-[.8] animate-pulse bg-[#f4f4f4]"/>)}</div>:error?<p className="rounded-lg border border-[#eee] bg-white p-4 text-xs text-[#a33b2f]">{error}</p>:products.length?<div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="py-6 text-xs text-[#777]">New picks are coming soon.</p>}
 </section>;
}
function StylePrompt(){
 return <section className="container-wide pb-8"><Link to="/stylist" className="flex items-center justify-between gap-3 border-y border-[#eee] bg-white px-1 py-4"><span className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f4e8f2] text-[#9b267e]"><Sparkles size={18}/></span><span><b className="block text-xs font-bold text-[#222] sm:text-sm">Build an outfit</b><small className="mt-0.5 block text-[10px] text-[#777] sm:text-xs">Find a look that fits your style and budget.</small></span></span><ArrowRight size={18} className="shrink-0 text-[#2874c8]"/></Link></section>;
}
export default function Home(){
 const {products=[],loading,error}=useCatalog();
 const budget=products.filter(p=>Number(p.onlinePrice??p.price)<=500).sort((a,b)=>(a.onlinePrice??a.price)-(b.onlinePrice??b.price)).slice(0,4);
 const trending=[...products].sort((a,b)=>(b.rating||0)-(a.rating||0)).slice(0,4);
 const women=products.filter(p=>p.audience==='Women').slice(0,4);
 const men=products.filter(p=>p.audience==='Men').slice(0,4);
 return <div className="home-editorial bg-white">
  <Hero/>
  <ServiceStrip/>
  <CategoryTiles/>
  <BudgetLinks/>
  <ProductSection eyebrow="Trending now" title="Popular picks" description="Explore products shoppers are viewing." products={trending} loading={loading} error={error}/>
  <ProductSection eyebrow="Great value" title="Under ₹500" description="Everyday finds at student-friendly prices." products={budget} href="/deals" loading={loading}/>
  {women.length>0&&<ProductSection eyebrow="Women's collection" title="Styles for her" products={women} href="/shop?audience=Women" loading={loading}/>}
  {men.length>0&&<ProductSection eyebrow="Men's collection" title="Styles for him" products={men} href="/shop?audience=Men" loading={loading}/>}
  <StylePrompt/>
 </div>;
}