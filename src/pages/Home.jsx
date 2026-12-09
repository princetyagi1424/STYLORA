import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/common/ProductCard';
import { useCatalog } from '../context/CatalogContext';

function ProductSection({eyebrow,title,description,products,href='/shop',loading,error}){
  return <section className="container-wide pb-9 sm:pb-12">
    <div className="mb-4 flex items-end justify-between gap-3"><div><p className="eyebrow">{eyebrow}</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#292321] sm:text-2xl">{title}</h2>{description&&<p className="mt-1 text-[11px] text-[#887d76] sm:text-xs">{description}</p>}</div><Link to={href} className="shrink-0 text-[11px] font-bold text-[#75494a] sm:text-xs">See all <ArrowRight size={13} className="ml-1 inline"/></Link></div>
    {loading?<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[1,2,3,4].map(i=><div key={i} className="aspect-[.72] animate-pulse rounded-2xl bg-[#eee9e4]"/>)}</div>:error?<p className="rounded-xl bg-[#fff5f2] p-4 text-xs text-[#a33b2f]">{error}</p>:products.length?<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="py-6 text-xs text-[#887d76]">New picks are coming soon.</p>}
  </section>;
}
export default function Home(){
  const {products=[],loading,error}=useCatalog();
  const budget=products.filter(p=>Number(p.onlinePrice??p.price)<=500).sort((a,b)=>(a.onlinePrice??a.price)-(b.onlinePrice??b.price)).slice(0,10);
  const trending=[...products].sort((a,b)=>(b.rating||0)-(a.rating||0)).slice(0,10);
  const women=products.filter(p=>p.audience==='Women').slice(0,5);
  const men=products.filter(p=>p.audience==='Men').slice(0,5);
  return <div className="home-editorial">
    <div className="container-wide flex items-center justify-center gap-2 py-2 text-center text-[9px] font-bold uppercase tracking-[.14em] text-[#75494a] sm:py-2.5 sm:text-[10px]"><Sparkles size={12}/> A better edit for everyday budgets <span className="text-[#c2a9a0]">·</span><Link to="/deals" className="underline underline-offset-2">Explore deals</Link></div>
    <Hero/>
    <CategoryTiles/>
    <section className="container-wide pb-8 sm:pb-11"><div className="budget-banner flex flex-col gap-4 rounded-[22px] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7"><div><p className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e8c9be]">Your budget, your style</p><h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Good style under ₹500.</h2><p className="mt-1 text-[11px] text-white/70 sm:text-xs">Small prices. Everyday upgrades.</p></div><div className="flex flex-wrap gap-2">{[199,299,499].map(n=><Link key={n} to={'/shop?max='+n} className="rounded-full border border-white/30 px-4 py-2 text-[10px] font-bold text-white transition hover:bg-white hover:text-[#342725]">Under ₹{n}</Link>)}</div></div></section>
    <ProductSection eyebrow="Worth a look" title="Trending right now" description="Popular picks from the current catalogue." products={trending} loading={loading} error={error}/>
    <ProductSection eyebrow="Spend smart" title="Under ₹500" description="Useful finds that stay within budget." products={budget} href="/deals" loading={loading} error={error}/>
    {women.length>0&&<ProductSection eyebrow="The women's edit" title="Everyday styles for her" products={women} href="/shop?audience=Women" loading={loading}/>}
    {men.length>0&&<ProductSection eyebrow="The men's edit" title="Everyday styles for him" products={men} href="/shop?audience=Men" loading={loading}/>}
    <section className="container-wide pb-12"><div className="grid gap-3 sm:grid-cols-3"><article className="feature-note"><Wallet size={19}/><div><h3>Know the total</h3><p>See online and COD prices before checkout.</p></div></article><article className="feature-note"><TrendingUp size={19}/><div><h3>Find better picks</h3><p>Search, filter and sort the catalogue with ease.</p></div></article><article className="feature-note"><Sparkles size={19}/><div><h3>Make it your style</h3><p>Save favourites and build outfit ideas.</p></div></article></div></section>
  </div>;
}