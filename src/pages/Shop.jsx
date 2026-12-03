import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { marketplaceNames, products } from '../data/products';
import ProductCard from '../components/common/ProductCard';

const categories = ['All', 'Tops', 'Bottoms', 'Bags', 'Footwear', 'Backpacks', 'Home & Kitchen'];
const budgets = [199, 299, 499, 999, 2000];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [audience, setAudience] = useState(params.get('audience') || 'All');
  const [marketplace, setMarketplace] = useState(params.get('marketplace') || 'All');
  const [maxPrice, setMaxPrice] = useState(Number(params.get('max')) || 10000);
  const [minRating, setMinRating] = useState('All');
  const [sort, setSort] = useState('price-low');
  const [searchValue, setSearchValue] = useState(params.get('q') || '');
  const [visibleCount, setVisibleCount] = useState(24);
  const query = params.get('q') || '';
  const searchableProducts = products.filter((product) => product.image && product.productUrl);

  const filtered = useMemo(() => {
    const term = query.toLowerCase().trim();
    const list = searchableProducts.filter((product) => {
      const searchable = [product.name, product.brand, product.marketplace, product.category, product.color, product.audience].join(' ').toLowerCase();
      const audienceMatch = audience === 'All' || product.audience === audience || product.audience === 'Unisex';
      const ratingMatch = minRating === 'All' || (product.rating && product.rating >= Number(minRating));
      return (category === 'All' || product.category === category)
        && audienceMatch
        && (marketplace === 'All' || product.marketplace === marketplace)
        && product.price <= maxPrice
        && ratingMatch
        && (!term || searchable.includes(term));
    });
    return list.sort((a, b) => sort === 'price-high'
      ? b.price - a.price
      : sort === 'rating'
        ? (b.rating || 0) - (a.rating || 0)
        : a.price - b.price);
  }, [searchableProducts, category, audience, marketplace, maxPrice, minRating, sort, query]);

  function setFilter(setter, value) {
    setter(value);
    setVisibleCount(24);
  }

  function submitSearch(event) {
    event.preventDefault();
    const next = {};
    if (searchValue.trim()) next.q = searchValue.trim();
    if (category !== 'All') next.category = category;
    if (audience !== 'All') next.audience = audience;
    if (maxPrice !== 10000) next.max = String(maxPrice);
    setParams(next);
    setVisibleCount(24);
  }

  function reset() {
    setCategory('All');
    setAudience('All');
    setMarketplace('All');
    setMaxPrice(10000);
    setMinRating('All');
    setSort('price-low');
    setSearchValue('');
    setParams({});
    setVisibleCount(24);
  }

  return (
    <section className="container-wide py-7 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#315b4c]">Marketplace product finder</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Browse and compare products</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#666]">Search real listings, compare marketplace prices and choose the store you prefer.</p>
        </div>
        <form onSubmit={submitSearch} className="flex h-11 w-full max-w-md items-center gap-2 rounded-lg border border-[#dedede] bg-white px-3">
          <Search size={17} className="shrink-0 text-[#777]"/>
          <input value={searchValue} onChange={(event) => setSearchValue(event.target.value)} className="min-w-0 flex-1 text-sm outline-none" placeholder="Search product or brand..." aria-label="Search products"/>
          <button className="text-xs font-bold text-[#315b4c]">Search</button>
        </form>
      </div>

      <div className="mb-5 rounded-xl border border-[#e8e8e8] bg-white p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold"><SlidersHorizontal size={15}/> Refine your search</span>
          <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-semibold text-[#315b4c]"><X size={13}/> Reset all</button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-[#555]">Category</span>
          {categories.map((item) => <button key={item} onClick={() => setFilter(setCategory, item)} className={'pill ' + (category === item ? 'pill-active' : '')}>{item}</button>)}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-[#555]">For</span>
          {['All', 'Women', 'Men', 'Unisex', 'General'].map((item) => <button key={item} onClick={() => setFilter(setAudience, item)} className={'pill ' + (audience === item ? 'pill-active' : '')}>{item === 'All' ? 'Everyone' : item}</button>)}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-[#555]">Budget</span>
          {budgets.map((amount) => <button key={amount} onClick={() => setFilter(setMaxPrice, amount)} className={'pill ' + (maxPrice === amount ? 'pill-active' : '')}>Under ₹{amount}</button>)}
          <button onClick={() => setFilter(setMaxPrice, 10000)} className={'pill ' + (maxPrice === 10000 ? 'pill-active' : '')}>Any price</button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-[#555]">Store</span>
          {['All', ...marketplaceNames].map((item) => <button key={item} onClick={() => setFilter(setMarketplace, item)} className={'pill ' + (marketplace === item ? 'pill-active' : '')}>{item === 'All' ? 'All stores' : item}</button>)}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#eee] pb-3">
        <p className="text-sm"><strong>{filtered.length}</strong> image-verified products</p>
        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="min-rating">Rating:</label>
          <select id="min-rating" value={minRating} onChange={(event) => setFilter(setMinRating, event.target.value)} className="rounded-md border border-[#ddd] bg-white px-2 py-2">
            <option value="All">Any</option><option value="3">3+ stars</option><option value="4">4+ stars</option>
          </select>
          <label htmlFor="sort-products">Sort:</label>
          <select id="sort-products" value={sort} onChange={(event) => setFilter(setSort, event.target.value)} className="rounded-md border border-[#ddd] bg-white px-2 py-2">
            <option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      {filtered.length ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.slice(0, visibleCount).map((product) => <ProductCard key={product.id} product={product}/>)}
          </div>
          {visibleCount < filtered.length && <div className="mt-8 text-center"><button onClick={() => setVisibleCount((count) => count + 24)} className="btn-outline min-w-48">Load 24 more products</button></div>}
        </>
      ) : (
        <div className="rounded-xl border border-[#e8e8e8] px-5 py-12 text-center">
          <Search size={26} className="mx-auto text-[#777]"/>
          <h2 className="mt-3 text-lg font-bold">No products found</h2>
          <p className="mt-1 text-sm text-[#666]">Try a different search term or relax a filter.</p>
          <button onClick={reset} className="btn-primary mt-4">Reset filters</button>
        </div>
      )}

      <p className="mt-7 text-[11px] leading-5 text-[#777]">Prices, ratings and availability are marketplace listing snapshots, not live feeds. Verify the selected size, colour, seller, delivery and final price on the original store.</p>
    </section>
  );
}
