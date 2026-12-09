import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, ShoppingCart, X, Scale, UserRound, PackageCheck } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { label: 'Home', to: '/' },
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

  function search(event) {
    event.preventDefault();
    const term = query.trim();
    if (term) navigate('/shop?q=' + encodeURIComponent(term));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e8e8] bg-white">
      <div className="container-wide">
        <div className="flex min-h-[68px] items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-md hover:bg-[#f4f4f4] lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={22}/></button>
            <Link to="/" className="flex items-center gap-2" aria-label="STYLORA home">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#315b4c] text-white"><ShoppingBag size={18}/></span>
              <span><strong className="block text-[21px] leading-5 tracking-tight">STYLORA</strong><small className="text-[10px] text-[#777]">SHOP SMART. SPEND LESS.</small></span>
            </Link>
          </div>

          <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => <NavLink key={item.label} to={item.to} end={item.to === '/'} className={({ isActive }) => 'text-[12px] font-semibold hover:text-[#315b4c] ' + (isActive ? 'text-[#315b4c]' : 'text-[#444]')}>{item.label}</NavLink>)}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <form onSubmit={search} className="hidden h-10 w-[190px] items-center gap-2 rounded-lg border border-[#e2e2e2] bg-[#fafafa] px-3 md:flex xl:w-[230px]">
              <Search size={16} className="shrink-0 text-[#777]"/>
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-[13px] outline-none" placeholder="Search products" aria-label="Search products"/>
            </form>
            <Link to="/orders" className="hidden h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold hover:bg-[#f7f7f7] lg:flex" title="My orders"><PackageCheck size={17}/> Orders</Link>
            <Link to={user?'/orders':'/account'} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-[#f7f7f7]" aria-label={user?'My account and orders':'Sign in'} title={user?'My account':'Sign in'}><UserRound size={18}/></Link>
            <Link to="/compare" className="relative hidden h-10 w-10 place-items-center rounded-lg hover:bg-[#f7f7f7] sm:grid" aria-label={'Compare, ' + compare.length + ' products'} title="Compare"><Scale size={18}/>{compare.length > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#315b4c] px-1 text-[9px] font-bold text-white">{compare.length}</span>}</Link>
            <Link to="/wishlist" className="relative hidden h-10 w-10 place-items-center rounded-lg hover:bg-[#f7f7f7] sm:grid" aria-label={'Wishlist, ' + wishlist.length + ' saved'} title="Wishlist"><Heart size={18}/>{wishlist.length > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#315b4c] px-1 text-[9px] font-bold text-white">{wishlist.length > 9 ? '9+' : wishlist.length}</span>}</Link>
            <Link to="/cart" className="relative grid h-10 w-10 place-items-center rounded-lg border border-[#e7e7e7]" aria-label={'Cart, ' + cartCount + ' items'} title="Cart"><ShoppingCart size={18}/>{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#315b4c] px-1 text-[10px] font-bold text-white">{cartCount > 9 ? '9+' : cartCount}</span>}</Link>
            <Link to="/stylist" className="btn-primary hidden sm:inline-flex">Build an outfit</Link>
          </div>
        </div>

        <form onSubmit={search} className="mb-3 flex h-10 items-center gap-2 rounded-lg border border-[#e2e2e2] bg-[#fafafa] px-3 md:hidden">
          <Search size={16} className="shrink-0 text-[#777]"/>
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="Search T-shirts, shoes, bags..." aria-label="Search products"/>
          <button type="submit" className="text-xs font-bold text-[#315b4c]">Search</button>
        </form>

        <nav className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto pb-3 xl:hidden" aria-label="Quick categories">
          {navItems.slice(1).map((item) => <Link key={item.label} to={item.to} className="shrink-0 rounded-full border border-[#e7e7e7] px-3 py-1.5 text-[11px] font-semibold text-[#444]">{item.label}</Link>)}
        </nav>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="absolute inset-0 h-full w-full" aria-label="Close menu" onClick={() => setMenuOpen(false)}/>
          <aside className="relative flex h-full w-[min(88%,360px)] flex-col bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#eee] pb-4"><strong className="text-xl">STYLORA</strong><button onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-[#f4f4f4]" aria-label="Close menu"><X/></button></div>
            <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-[#777]">Browse</p>
            <nav className="flex flex-col">{navItems.map((item) => <Link key={item.label} to={item.to} className="border-b border-[#eee] py-3.5 text-sm font-semibold">{item.label}</Link>)}</nav>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold">
              <Link to="/cart" className="rounded-lg border p-3">Cart ({cartCount})</Link>
              <Link to="/compare" className="rounded-lg border p-3">Compare ({compare.length})</Link>
              <Link to="/wishlist" className="rounded-lg border p-3">Wishlist ({wishlist.length})</Link>
              <Link to={user?'/orders':'/account'} className="rounded-lg border p-3">{user?'My orders':'Sign in'}</Link>
            </div>
            <Link to="/stylist" className="btn-primary mt-3">Help me build an outfit</Link>
            <p className="mt-auto text-xs leading-5 text-[#777]">Place your order on STYLORA and follow delivery updates from your account.</p>
          </aside>
        </div>
      )}
    </header>
  );
}
