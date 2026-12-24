import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';
import ProductCard from '../components/common/ProductCard';
import { getCatalogCategories } from '../utils/catalogCategories';
const budgets=[199,299,499,999,2000];

export default function Shop(){
  const [params,setParams]=useSearchParams();
  const {products,loading,error}=useCatalog();
  const categories=useMemo(()=>getCatalogCategories(products),[products]);
  const [category,setCategory]=useState(params.get('category')||'All');
  const [audience,setAudience]=useState(params.get('audience')||'All');
  const [maxPrice,setMaxPrice]=useState(Number(params.get('max'))||10000);
  const [minRating,setMinRating]=useState('All');
  const [sort,setSort]=useState('price-low');
  const [searchValue,setSearchValue]=useState(params.get('q')||'');
  const [visibleCount,setVisibleCount]=useState(24);
  const query=params.get('q')||'';
  useEffect(()=>{setCategory(params.get('category')||'All');setAudience(params.get('audience')||'All');setMaxPrice(Number(params.get('max'))||10000);setSearchValue(params.get('q')||'');setVisibleCount(24);},[params]);
  const filtered=useMemo(()=>{
    const term=query.toLowerCase().trim();
    const list=products.filter(product=>{
      const searchable=[product.name,product.brand,product.category,product.color,product.audience].join(' ').toLowerCase();
      const audienceMatch=audience==='All'||product.audience===audience||product.audience==='Unisex';
      const ratingMatch=minRating==='All'||(product.rating&&product.rating>=Number(minRating));
      return(category==='All'||product.category===category)&&audienceMatch&&product.onlinePrice<=maxPrice&&ratingMatch&&(!term||searchable.includes(term));
    });
    return list.sort((a,b)=>sort==='price-high'?b.onlinePrice-a.onlinePrice:sort==='rating'?(b.rating||0)-(a.rating||0):a.onlinePrice-b.onlinePrice);
  },[products,category,audience,maxPrice,minRating,sort,query]);
  function setFilter(setter,value){setter(value);setVisibleCount(24);}
  function submitSearch(event){event.preventDefault();const next={};if(searchValue.trim())next.q=searchValue.trim();if(category!=='All')next.category=category;if(audience!=='All')next.audience=audience;if(maxPrice!==10000)next.max=String(maxPrice);setParams(next);setVisibleCount(24);}
  function reset(){setCategory('All');setAudience('All');setMaxPrice(10000);setMinRating('All');setSort('price-low');setSearchValue('');setParams({});setVisibleCount(24);}
  const activeFilters=(category!=='All'?1:0)+(audience!=='All'?1:0)+(maxPrice!==10000?1:0)+(minRating!=='All'?1:0);
  return <section className="container-wide py-5 sm:py-9">
    <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
      <div><p className="eyebrow">STYLORA catalogue</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Find your next favourite</h1><p className="mt-1 text-xs text-[#82766e] sm:text-sm">Browse products, compare prices and choose what works for you.</p></div>
      <form onSubmit={submitSearch} className="flex h-11 w-full items-center gap-2 rounded-xl border border-[#e7ddd5] bg-[#f5efea] px-3 sm:max-w-sm"><Search size={17} className="shrink-0 text-[#778179]"/><input value={searchValue} onChange={e=>setSearchValue(e.target.value)} className="min-w-0 flex-1 bg-transparent text-xs outline-none sm:text-sm" placeholder="Search products or brands" aria-label="Search products"/><button className="text-xs font-bold text-[#875d57]">Search</button></form>
    </div>
    <div className="hide-scrollbar -mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">{categories.map(item=><button key={item} onClick={()=>setFilter(setCategory,item)} aria-pressed={category===item} className={'shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-bold '+(category===item?'border-[#875d57] bg-[#f4eae5] text-[#875d57]':'border-[#e3e9e4] bg-white text-[#4e5a51]')}>{item}</button>)}</div>
    <div className="mb-4 flex items-center justify-between gap-3">
      <p className="text-xs text-[#82766e]"><strong className="text-[#202923]">{filtered.length}</strong> products {activeFilters>0&&<span>· {activeFilters} filters applied</span>}</p>
      <div className="flex items-center gap-2">
        <details className="group relative sm:hidden"><summary className="flex min-h-9 list-none cursor-pointer items-center gap-1.5 rounded-lg border border-[#dfe6e0] px-3 text-xs font-bold text-[#344239]"><SlidersHorizontal size={14}/> Filters {activeFilters>0&&<span className="rounded-full bg-[#875d57] px-1.5 text-[9px] text-white">{activeFilters}</span>}<ChevronDown size={13}/></summary><div className="absolute right-0 z-30 mt-2 w-[min(88vw,340px)] rounded-xl border border-[#e7ddd5] bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between"><strong className="text-sm">Filters</strong><button onClick={reset} className="text-xs font-bold text-[#875d57]">Clear all</button></div>
          <label className="mb-1 block text-[11px] font-bold text-[#82766e]">Shop for</label><select value={audience} onChange={e=>setFilter(setAudience,e.target.value)} className="mb-3 h-10 w-full rounded-lg border border-[#dfe6e0] bg-white px-3 text-xs"><option value="All">Everyone</option><option>Women</option><option>Men</option><option>Unisex</option><option>General</option></select>
          <label className="mb-1 block text-[11px] font-bold text-[#82766e]">Maximum budget</label><select value={maxPrice} onChange={e=>setFilter(setMaxPrice,Number(e.target.value))} className="mb-3 h-10 w-full rounded-lg border border-[#dfe6e0] bg-white px-3 text-xs"><option value={10000}>Any price</option>{budgets.map(n=><option key={n} value={n}>Under ₹{n}</option>)}</select>
          <label className="mb-1 block text-[11px] font-bold text-[#82766e]">Minimum rating</label><select value={minRating} onChange={e=>setFilter(setMinRating,e.target.value)} className="h-10 w-full rounded-lg border border-[#dfe6e0] bg-white px-3 text-xs"><option value="All">Any rating</option><option value="3">3 stars & above</option><option value="4">4 stars & above</option></select>
        </div></details>
        <label className="flex min-h-9 items-center gap-1.5 rounded-lg border border-[#dfe6e0] px-2.5 text-[11px] font-semibold text-[#566158] sm:text-xs">Sort <select aria-label="Sort products" value={sort} onChange={e=>setFilter(setSort,e.target.value)} className="max-w-[125px] bg-transparent font-bold text-[#26352a] outline-none sm:max-w-none"><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label>
      </div>
    </div>
    <div className="mb-4 hidden rounded-xl border border-[#e7ece8] bg-white p-3 sm:block">
      <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-[11px] font-bold text-[#82766e]">Shop for</span>{['All','Women','Men','Unisex','General'].map(item=><button key={item} onClick={()=>setFilter(setAudience,item)} aria-pressed={audience===item} className={'pill '+(audience===item?'pill-active':'')}>{item==='All'?'Everyone':item}</button>)}<span className="ml-3 mr-1 text-[11px] font-bold text-[#82766e]">Budget</span>{budgets.map(n=><button key={n} onClick={()=>setFilter(setMaxPrice,n)} aria-pressed={maxPrice===n} className={'pill '+(maxPrice===n?'pill-active':'')}>Under ₹{n}</button>)}<button onClick={()=>setFilter(setMaxPrice,10000)} aria-pressed={maxPrice===10000} className={'pill '+(maxPrice===10000?'pill-active':'')}>Any price</button><span className="ml-3 mr-1 text-[11px] font-bold text-[#82766e]">Rating</span><select value={minRating} onChange={e=>setFilter(setMinRating,e.target.value)} className="rounded-lg border border-[#dfe6e0] bg-white px-3 py-2 text-xs"><option value="All">Any</option><option value="3">3+ stars</option><option value="4">4+ stars</option></select>{activeFilters>0&&<button onClick={reset} className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#875d57]"><X size={13}/> Clear filters</button>}</div>
    </div>
    {loading?<p className="py-12 text-center text-sm text-[#82766e]">Finding products…</p>:error?<p className="py-12 text-center text-sm text-red-700">{error}</p>:filtered.length?<><div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">{filtered.slice(0,visibleCount).map(product=><ProductCard key={product.id} product={product}/>)}</div>{visibleCount<filtered.length&&<div className="mt-8 text-center"><button onClick={()=>setVisibleCount(n=>n+24)} className="btn-outline min-w-48">Load 24 more products</button></div>}</>:<div className="rounded-xl border border-dashed border-[#dce4dd] px-5 py-12 text-center"><Search size={27} className="mx-auto text-[#8b958d]"/><h2 className="mt-3 text-lg font-bold">No matching products</h2><p className="mt-1 text-xs text-[#82766e]">Try another keyword or remove a filter.</p><button onClick={reset} className="btn-primary mt-4">Clear filters</button></div>}
    <p className="mt-7 text-[10px] leading-5 text-[#879088]">Prices and availability can change at the original store. Your selected STYLORA total is confirmed before order placement.</p>
  </section>;
}
