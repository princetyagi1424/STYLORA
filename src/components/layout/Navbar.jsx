import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, ShoppingCart, X, Scale, UserRound, PackageCheck } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Men', to: '/shop?audience=Men' },
  { label: 'Women', to: '/shop?audience=Women' },
  { label: 'Under ₹500', to: '/deals' },
  { label: 'Home & Kitchen', to: '/shop?category=Home%20%26%20Kitchen' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { wishlist, cartCount, compare } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  function search(event) {
    event.preventDefault();
    const term = query.trim();
    if (term) { navigate('/shop?q=' + encodeURIComponent(term)); setQuery(''); }
  }

  const iconLink = 'relative grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[#29332d] transition hover:bg-[#f1f5f2]';
  return (
    <header className="sticky top-0 z-40 border-b border-[#e8ede9] bg-white/95 shadow-[0_2px_12px_rgba(20,40,25,.035)] backdrop-blur">
      <div className="container-wide">
        <div className="flex min-h-[66px] items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <button className="grid h-10 w-10 shrink-0 place-items-center rounded-xl hover:bg-[#f3f6f3] lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu"><Menu size={21}/></button>
            <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="STYLORA home">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#285b49] text-white"><ShoppingBag size={19}/></span>
              <span><strong className="block text-[20px] leading-5 tracking-tight sm:text-[22px]">STYLORA</strong><small className="text-[9px] font-medium tracking-wide text-[#7b857e]">SHOP SMART. SPEND LESS.</small></span>
            </Link>
          </div>
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => <NavLink key={item.label} to={item.to} className={({ isActive }) => 'whitespace-nowrap text-[12px] font-bold transition hover:text-[#285b49] ' + (isActive ? 'text-[#285b49]' : 'text-[#4d5750]')}>{item.label}</NavLink>)}
          </nav>
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <form onSubmit={search} className="mr-1 hidden h-10 w-[180px] items-center gap-2 rounded-xl border border-[#e4e9e5] bg-[#f8faf8] px-3 md:flex xl:w-[220px]">
              <Search size={16} className="shrink-0 text-[#7b857e]"/><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full min-w-0 bg-transparent text-[12px] outline-none" placeholder="Search products" aria-label="Search products"/>
            </form>
            <Link to="/orders" className="hidden h-10 items-center gap-1.5 rounded-xl px-2 text-xs font-bold hover:bg-[#f1f5f2] lg:flex" title="My orders"><PackageCheck size={17}/> Orders</Link>
            <Link to={user?'/orders':'/account'} className={iconLink} aria-label={user?'My account and orders':'Sign in'} title={user?'My account':'Sign in'}><UserRound size={19}/></Link>
            <Link to="/compare" className={iconLink+' hidden sm:grid'} aria-label={'Compare, '+compare.length+' products'} title="Compare"><Scale size={18}/>{compare.length>0&&<span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#285b49] px-1 text-[9px] font-bold text-white">{compare.length}</span>}</Link>
            <Link to="/wishlist" className={iconLink+' hidden sm:grid'} aria-label={'Wishlist, '+wishlist.length+' saved'} title="Wishlist"><Heart size={18}/>{wishlist.length>0&&<span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#285b49] px-1 text-[9px] font-bold text-white">{wishlist.length>9?'9+':wishlist.length}</span>}</Link>
            <Link to="/cart" className={iconLink+' border border-[#e5eae6]'} aria-label={'Cart, '+cartCount+' items'} title="Cart"><ShoppingCart size={19}/>{cartCount>0&&<span className="absolute -right-0.5 -top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#285b49] px-1 text-[9px] font-bold text-white">{cartCount>9?'9+':cartCount}</span>}</Link>
            <Link to="/stylist" className="ml-1 hidden min-h-10 items-center rounded-xl bg-[#285b49] px-4 text-xs font-bold text-white transition hover:bg-[#1e4839] sm:inline-flex">Build an outfit</Link>
          </div>
        </div>
        <form onSubmit={search} className="mb-2.5 flex h-10 items-center gap-2 rounded-xl border border-[#e4e9e5] bg-[#f8faf8] px-3 md:hidden">
          <Search size={16} className="shrink-0 text-[#7b857e]"/><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full min-w-0 bg-transparent text-xs outline-none" placeholder="Search products, brands and categories" aria-label="Search products"/><button type="submit" className="shrink-0 text-xs font-bold text-[#285b49]">Search</button>
        </form>
        <nav className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto pb-2.5 xl:hidden" aria-label="Quick categories">
          {navItems.map((item) => <Link key={item.label} to={item.to} className="shrink-0 rounded-full border border-[#e4e9e5] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#465149] hover:border-[#9bb5a4]">{item.label}</Link>)}
        </nav>
      </div>
      {menuOpen && <div className="fixed inset-0 z-50 bg-[#17251c]/40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="absolute inset-0 h-full w-full cursor-default" aria-label="Close menu" onClick={() => setMenuOpen(false)}/>
        <aside className="relative flex h-full w-[min(88%,370px)] flex-col bg-white p-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#edf0ed] pb-4"><Link to="/" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#285b49] text-white"><ShoppingBag size={17}/></span><strong className="text-lg">STYLORA</strong></Link><button onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-[#f3f6f3]" aria-label="Close menu"><X/></button></div>
          <p className="mb-2 mt-6 text-[10px] font-bold uppercase tracking-[.14em] text-[#879188]">Browse categories</p>
          <nav className="flex flex-col">{navItems.map((item) => <Link key={item.label} to={item.to} className="border-b border-[#edf0ed] py-4 text-sm font-bold">{item.label}</Link>)}</nav>
          <p className="mb-2 mt-6 text-[10px] font-bold uppercase tracking-[.14em] text-[#879188]">Your shopping</p>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <Link to="/cart" className="rounded-xl border border-[#e5eae6] p-3">Cart ({cartCount})</Link><Link to="/orders" className="rounded-xl border border-[#e5eae6] p-3">My orders</Link>
            <Link to="/wishlist" className="rounded-xl border border-[#e5eae6] p-3">Wishlist ({wishlist.length})</Link><Link to="/compare" className="rounded-xl border border-[#e5eae6] p-3">Compare ({compare.length})</Link>
            <Link to={user?'/orders':'/account'} className="col-span-2 rounded-xl border border-[#e5eae6] p-3">{user?'My account':'Sign in / Create account'}</Link>
          </div>
          <Link to="/stylist" className="btn-primary mt-4">Build an outfit</Link>
          <p className="mt-auto pt-6 text-[11px] leading-5 text-[#8a938c]">Simple shopping. Clear prices. Order updates in one place.</p>
        </aside>
      </div>}
    </header>
  );
}
