import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Wallet, Tags, Sparkles } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import { useCatalog } from '../context/CatalogContext';

function ProductSection({eyebrow,title,description,products,href='/shop',loading,error}){
  return <section className="container-wide pb-7 sm:pb-12">
    <div className="mb-3 flex items-end justify-between gap-3 sm:mb-4"><div><p className="eyebrow">{eyebrow}</p><h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#292321] sm:text-2xl">{title}</h2>{description&&<p className="mt-1 text-[10px] text-[#887d76] sm:text-xs">{description}</p>}</div><Link to={href} className="shrink-0 text-[10px] font-bold text-[#75494a] sm:text-xs">See all <ArrowRight size={12} className="ml-1 inline"/></Link></div>
    {loading?<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="aspect-[.78] animate-pulse rounded-2xl bg-[#eee9e4]"/>)}</div>:error?<p className="rounded-xl bg-[#fff5f2] p-4 text-xs text-[#a33b2f]">{error}</p>:products.length?<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="py-6 text-xs text-[#887d76]">New picks are coming soon.</p>}
  </section>;
}

function TrustStrip(){
  const items=[{Icon:BadgeCheck,title:'Clear prices',detail:'See price before you shop'},{Icon:Wallet,title:'COD price shown',detail:'Know the difference upfront'},{Icon:Tags,title:'Compare picks',detail:'Find options that fit'}];
  return <section className="container-wide pt-3 sm:pt-5"><div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-[#eadfd7] bg-white">{items.map(({Icon,title,detail},i)=><div key={title} className={'flex min-w-0 items-center gap-2 px-2 py-3 sm:gap-3 sm:px-4 '+(i?'border-l border-[#eee5df]':'')}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5ece7] text-[#875d57] sm:h-9 sm:w-9"><Icon size={15}/></span><span className="min-w-0"><b className="block truncate text-[9px] font-extrabold text-[#332925] sm:text-xs">{title}</b><small className="hidden text-[9px] text-[#887b73] sm:block">{detail}</small></span></div>)}</div></section>;
}

function BudgetEdit(){
  return <section className="container-wide pb-6 sm:pb-11"><div className="budget-banner relative overflow-hidden rounded-[20px] p-4 text-white sm:rounded-[24px] sm:p-7"><div className="relative z-10 flex items-center justify-between gap-2"><div><p className="text-[8px] font-extrabold uppercase tracking-[.18em] text-[#e8c9be] sm:text-[9px]">Your budget, your style</p><h2 className="mt-1 text-xl font-black tracking-tight sm:text-3xl">Good style under ₹500.</h2><p className="mt-1 text-[9px] text-white/75 sm:text-xs">Everyday finds. Sensible prices.</p></div><Link to="/deals" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 sm:h-12 sm:w-12"><ArrowRight size={19}/></Link></div><div className="relative z-10 mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">{[199,299,499,999].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full border border-white/30 px-3 py-1.5 text-[9px] font-bold text-white transition hover:bg-white hover:text-[#342725] sm:px-4 sm:py-2 sm:text-[10px]">Under ₹{n}</Link>)}</div><span className="pointer-events-none absolute -right-6 -top-14 h-36 w-36 rounded-full border border-white/10 sm:h-56 sm:w-56"/><span className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full border border-white/10"/></div></section>;
}

export default function Home(){
  const {products=[],loading,error}=useCatalog();
  const budget=products.filter(p=>Number(p.onlinePrice??p.price)<=500).sort((a,b)=>(a.onlinePrice??a.price)-(b.onlinePrice??b.price)).slice(0,4);
  const trending=[...products].sort((a,b)=>(b.rating||0)-(a.rating||0)).slice(0,4);
  const women=products.filter(p=>p.audience==='Women').slice(0,4);
  const men=products.filter(p=>p.audience==='Men').slice(0,4);
  return <div className="home-editorial">
    <Hero/>
    <TrustStrip/>
    <CategoryTiles/>
    <BudgetEdit/>
    <ProductSection eyebrow="Picked from the catalogue" title="Popular right now" description="Explore products with clear listing prices." products={trending} loading={loading} error={error}/>
    <ProductSection eyebrow="Spend a little less" title="Under ₹500 finds" description="Useful everyday picks within your budget." products={budget} href="/deals" loading={loading} error={error}/>
    {women.length>0&&<ProductSection eyebrow="The women's edit" title="Everyday styles for her" products={women} href="/shop?audience=Women" loading={loading}/>}
    {men.length>0&&<ProductSection eyebrow="The men's edit" title="Everyday styles for him" products={men} href="/shop?audience=Men" loading={loading}/>}
    <section className="container-wide pb-8 sm:pb-12"><Link to="/stylist" className="flex items-center justify-between gap-3 rounded-2xl border border-[#eadfd7] bg-[#f5ece7] p-4 sm:p-6"><span className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#875d57]"><Sparkles size={18}/></span><span><b className="block text-xs font-extrabold text-[#332925] sm:text-sm">Not sure what to wear?</b><small className="mt-1 block text-[10px] text-[#887b73] sm:text-xs">Build an outfit around your budget and style.</small></span></span><ArrowRight size={18} className="shrink-0 text-[#875d57]"/></Link></section>
  </div>;
}