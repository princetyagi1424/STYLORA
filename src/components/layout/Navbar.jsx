import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Menu, Search, ShoppingBag, ShoppingCart, X, Scale, UserRound, PackageCheck, House, Grid2X2, Sparkles, Download, Smartphone } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';

const navItems=[
  {label:'New & popular',to:'/shop'},
  {label:'Women',to:'/shop?audience=Women'},
  {label:'Men',to:'/shop?audience=Men'},
  {label:'Bags & accessories',to:'/shop?category=Bags'},
  {label:'Footwear',to:'/shop?category=Footwear'},
  {label:'Under ₹500',to:'/deals'}
];
export default function Navbar(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [query,setQuery]=useState('');
  const [installPrompt,setInstallPrompt]=useState(null);
  const [isInstalled,setIsInstalled]=useState(false);
  const [installHelpOpen,setInstallHelpOpen]=useState(false);
  const {wishlist,cartCount,compare}=useShop();
  const {user}=useAuth();
  const navigate=useNavigate();
  const location=useLocation();
  useEffect(()=>setMenuOpen(false),[location.pathname,location.search]);
  useEffect(()=>{const installed=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;setIsInstalled(installed);const capture=e=>{e.preventDefault();setInstallPrompt(e)};const done=()=>{setIsInstalled(true);setInstallPrompt(null)};window.addEventListener('beforeinstallprompt',capture);window.addEventListener('appinstalled',done);return()=>{window.removeEventListener('beforeinstallprompt',capture);window.removeEventListener('appinstalled',done)}},[]);
  async function installApp(){if(installPrompt){try{installPrompt.prompt();const choice=await installPrompt.userChoice;if(choice?.outcome==='accepted')setIsInstalled(true);setInstallPrompt(null);return;}catch{setInstallPrompt(null)}}setInstallHelpOpen(true)}
  useEffect(()=>{if(!menuOpen)return;const onKey=e=>{if(e.key==='Escape')setMenuOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[menuOpen]);
  function search(e){e.preventDefault();if(query.trim()){navigate('/shop?q='+encodeURIComponent(query.trim()));setQuery('')}}
  const iconClass='relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#39302c] transition hover:bg-[#f3ece7]';
  return <>
    <div className="hidden bg-[#203f30] text-center py-2 text-[10px] font-semibold tracking-[.08em] text-white sm:block">THE EVERYDAY EDIT · GOOD FINDS, BETTER PRICES <span className="mx-2 text-white/40">|</span><Link to="/deals" className="underline underline-offset-2">Explore picks under ₹500</Link></div>
    <header className="sticky top-0 z-40 border-b border-[#e9dfd7] bg-[#fbf8f4] shadow-[0_3px_18px_rgba(45,34,28,.045)]">
      <div className="container-wide">
        <div className="flex min-h-[66px] items-center justify-between gap-3 sm:min-h-[78px]">
          <div className="flex min-w-0 items-center gap-2">
            <button className="grid h-10 w-9 shrink-0 place-items-center rounded-lg hover:bg-[#f3f6f3] lg:hidden" onClick={()=>setMenuOpen(true)} aria-label="Open navigation"><Menu size={21}/></button>
            <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="STYLORA home">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#292321] text-white sm:h-11 sm:w-11"><ShoppingBag size={20}/></span>
              <span className="sm:hidden"><small className="block text-[10px] leading-4 text-[#887b73]">Hello,</small><strong className="block text-[15px] leading-5 tracking-tight text-[#292321]">Let’s shop!</strong></span><span className="hidden sm:block"><strong className="block text-[21px] leading-5 tracking-[-.045em] sm:text-[25px]">STYLORA</strong><small className="text-[8px] font-semibold tracking-[.13em] text-[#887b73] sm:text-[9px]">SHOP SMART. SPEND LESS.</small></span>
            </Link>
          </div>
          <form onSubmit={search} className="mx-5 hidden h-11 max-w-[510px] flex-1 items-center gap-3 rounded-full border border-[#e7ddd5] bg-[#f5efea] px-4 lg:flex">
            <Search size={18} className="shrink-0 text-[#887b73]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full min-w-0 bg-transparent text-[13px] outline-none" placeholder="Search for products, brands and more" aria-label="Search products"/><span className="rounded-md bg-white px-2 py-1 text-[9px] text-[#89938b]">SEARCH</span>
          </form>
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <Link to="/orders" className="hidden h-10 items-center gap-2 rounded-full px-3 text-xs font-bold hover:bg-[#f1f5f2] xl:flex"><PackageCheck size={17}/> Orders</Link>
            <Link to={user?'/orders':'/account'} className={iconClass+' hidden sm:grid'} aria-label={user?'My account':'Sign in'} title="Account"><UserRound size={19}/></Link>
            <Link to="/compare" className={iconClass+' hidden sm:grid'} aria-label="Compare products" title="Compare"><Scale size={18}/>{compare.length>0&&<span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#292321] px-1 text-[9px] font-bold text-white">{compare.length}</span>}</Link>
            <Link to="/wishlist" className={iconClass} aria-label="Wishlist" title="Wishlist"><Heart size={18}/>{wishlist.length>0&&<span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#292321] px-1 text-[9px] font-bold text-white">{wishlist.length>9?'9+':wishlist.length}</span>}</Link>
            <Link to="/cart" className={iconClass} aria-label="Shopping cart" title="Cart"><ShoppingCart size={20}/>{cartCount>0&&<span className="absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#292321] px-1 text-[9px] font-bold text-white">{cartCount>9?'9+':cartCount}</span>}</Link>
            <Link to="/stylist" className="ml-2 hidden min-h-10 items-center gap-2 rounded-full bg-[#292321] px-4 text-xs font-bold text-white transition hover:bg-[#493b36] md:inline-flex"><Sparkles size={14}/> Style me</Link>
          </div>
        </div>
        <form onSubmit={search} className="mb-2.5 flex h-11 items-center gap-2.5 rounded-2xl border border-[#e7ddd5] bg-white px-3 shadow-[0_2px_8px_rgba(45,34,28,.04)] lg:hidden">
          <Search size={16} className="shrink-0 text-[#887b73]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full min-w-0 bg-transparent text-xs outline-none" placeholder="Search by product, brand or category" aria-label="Search products"/><button type="submit" className="shrink-0 rounded-xl bg-[#292321] px-3 py-2 text-[10px] font-extrabold text-white">Search</button>
        </form>
        <nav className="hide-scrollbar -mx-1 hidden gap-7 overflow-x-auto pb-3 lg:flex" aria-label="Shopping categories">
          {navItems.map(item=><NavLink key={item.label} to={item.to} className={({isActive})=>'relative shrink-0 py-1 text-[12px] font-bold transition hover:text-[#292321] '+(isActive?'text-[#292321]':'text-[#4f5a51')}>{item.label}</NavLink>)}
        </nav>
      </div>
      {menuOpen&&createPortal(<div className="fixed inset-0 z-[100] bg-[#211b18]/55 backdrop-blur-[2px] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="absolute inset-0 h-full w-full cursor-default" aria-label="Close menu" onClick={()=>setMenuOpen(false)}/>
        <aside className="relative flex h-[100dvh] w-[min(88%,390px)] flex-col overflow-y-auto bg-[#fbf8f4] p-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#e9dfd7] pb-4"><Link to="/" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#292321] text-white"><ShoppingBag size={17}/></span><strong className="text-lg tracking-tight">STYLORA</strong></Link><button onClick={()=>setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-[#f0f3ef]" aria-label="Close menu"><X/></button></div>
          <p className="mb-2 mt-6 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#96877f]">Discover</p>
          <nav className="flex flex-col">{navItems.map(item=><Link key={item.label} to={item.to} className="border-b border-[#e9dfd7] py-4 text-sm font-bold">{item.label}</Link>)}</nav>
          <p className="mb-2 mt-6 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#96877f]">Your account</p>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <Link to="/orders" className="rounded-xl border border-[#e1e7e1] bg-white p-3">My orders</Link><Link to={user?'/orders':'/account'} className="rounded-xl border border-[#e1e7e1] bg-white p-3">{user?'My account':'Sign in'}</Link>
            <Link to="/wishlist" className="rounded-xl border border-[#e1e7e1] bg-white p-3">Wishlist ({wishlist.length})</Link><Link to="/compare" className="rounded-xl border border-[#e1e7e1] bg-white p-3">Compare ({compare.length})</Link>
          </div>
          <button type="button" onClick={installApp} disabled={isInstalled} className="mt-3 flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#e6d9d0] bg-white px-4 text-left text-xs font-bold text-[#263b2d] disabled:opacity-60"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f4eae5] text-[#292321]"><Download size={17}/></span><span className="flex-1">{isInstalled?'STYLORA is installed':'Install STYLORA'}<small className="mt-0.5 block font-normal text-[#7a857d]">{isInstalled?'Open it from your home screen':'Add the app to your home screen'}</small></span><Smartphone size={17}/></button>
          <Link to="/stylist" className="btn-primary mt-3"><Sparkles size={15}/> Build an outfit</Link>
          <p className="mt-auto pt-6 text-[11px] leading-5 text-[#8a938c]">Simple shopping. Clear prices. Order updates in one place.</p>
        </aside>
      </div>,document.body)}
    </header>
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#e9dfd7] bg-[#fffdfb] px-1 pb-[max(env(safe-area-inset-bottom),7px)] pt-2 shadow-[0_-5px_22px_rgba(20,35,24,.08)] sm:hidden" aria-label="Mobile bottom navigation">
      {[{to:'/',label:'Home',Icon:House},{to:'/shop',label:'Categories',Icon:Grid2X2},{to:'/wishlist',label:'Saved',Icon:Heart,count:wishlist.length},{to:'/cart',label:'Cart',Icon:ShoppingCart,count:cartCount},{to:user?'/orders':'/account',label:user?'Orders':'Account',Icon:user?PackageCheck:UserRound}].map(({to,label,Icon,count})=><Link key={label} to={to} className={'relative flex min-h-12 flex-col items-center justify-center gap-1 text-[9px] font-bold '+(location.pathname===to?'text-[#292321]':'text-[#887b73')}><span className="relative"><Icon size={19}/>{count>0&&<i className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#292321] px-1 text-[8px] not-italic text-white">{count>9?'9+':count}</i>}</span>{label}</Link>)}
    </nav>
    {installHelpOpen&&createPortal(<div className="fixed inset-0 z-[120] grid place-items-center bg-[#211b18]/60 p-4" role="dialog" aria-modal="true" aria-labelledby="install-title"><button className="absolute inset-0" aria-label="Close install instructions" onClick={()=>setInstallHelpOpen(false)}/><section className="relative w-full max-w-sm rounded-3xl border border-[#e9dfd7] bg-[#fbf8f4] p-5 shadow-2xl"><div className="flex items-start justify-between gap-3"><div><p className="eyebrow">STYLORA app</p><h2 id="install-title" className="mt-1 text-xl font-extrabold">Add STYLORA to your phone</h2></div><button onClick={()=>setInstallHelpOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white"><X size={18}/></button></div><div className="mt-4 space-y-3 text-xs leading-5 text-[#665951]"><p><strong className="text-[#292321]">Android (Chrome):</strong> Open the browser menu, choose “Install app” or “Add to Home screen”, then confirm.</p><p><strong className="text-[#292321]">iPhone (Safari):</strong> Tap Share, choose “Add to Home Screen”, then tap Add.</p><p className="rounded-xl bg-[#f1e8e1] p-3">After installation, STYLORA opens in its own app window. Some offline features still require an internet connection.</p></div><button onClick={()=>setInstallHelpOpen(false)} className="btn-primary mt-4 w-full">Got it</button></section></div>,document.body)}
  </>;
}
