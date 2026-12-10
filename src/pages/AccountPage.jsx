import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthPage from './AuthPage';
import { UserRound, PackageCheck, MapPin, Heart, Scale, ShoppingCart, Headphones, ShieldCheck, ChevronRight, LogOut, CreditCard, RotateCcw, Tag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

function AccountLink({to,Icon,title,subtitle,badge,color='#2874c8'}){
 return <Link to={to} className="flex min-h-[68px] items-center gap-3 border-b border-[#eee] px-3 py-3 transition hover:bg-[#fafafa]">
  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{background:color+'14',color}}><Icon size={19}/></span>
  <span className="min-w-0 flex-1"><strong className="block text-[13px] font-semibold text-[#222]">{title}</strong>{subtitle&&<small className="mt-0.5 block text-[10px] text-[#777]">{subtitle}</small>}</span>
  {badge!==undefined&&<span className="text-[10px] font-semibold text-[#777]">{badge}</span>}
  <ChevronRight size={16} className="shrink-0 text-[#999]"/>
 </Link>;
}
function Group({title,children}){return <section className="mt-5 overflow-hidden rounded-xl border border-[#e9e9e9] bg-white"><h2 className="border-b border-[#eee] px-4 py-3 text-[12px] font-bold text-[#555]">{title}</h2>{children}</section>}
export default function AccountPage(){
 const {user,loading,signOut}=useAuth();
 const {wishlist,cartCount,compare}=useShop();
 if(loading)return <section className="container-wide py-16 text-center text-sm text-[#666]">Loading your account…</section>;
 if(!user)return <AuthPage/>;
 const name=user.displayName||user.email?.split('@')[0]||'STYLORA customer';
 const initial=(name.trim()[0]||'S').toUpperCase();
 async function logout(){try{await signOut();}catch(error){window.alert(error.message||'Could not sign out.');}}
 return <section className="container-wide min-h-[65vh] max-w-4xl py-5 sm:py-9">
  <div className="flex items-center gap-3 border-b border-[#eee] pb-5">
   {user.photoURL?<img src={user.photoURL} alt="" className="h-14 w-14 rounded-full border border-[#eee] object-cover"/>:<span className="grid h-14 w-14 place-items-center rounded-full bg-[#eaf3ff] text-xl font-bold text-[#2874c8]">{initial}</span>}
   <div className="min-w-0 flex-1"><p className="text-[11px] text-[#777]">Hello,</p><h1 className="truncate text-xl font-bold text-[#222]">{name}</h1><p className="truncate text-xs text-[#777]">{user.email}</p></div>
   <span className="rounded-full bg-[#f1f8f2] px-3 py-1 text-[9px] font-bold text-[#27834b]">Signed in</span>
  </div>
  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
   {[{to:'/orders',Icon:PackageCheck,label:'Orders',value:'Track purchases',color:'#2874c8'},{to:'/wishlist',Icon:Heart,label:'Wishlist',value:wishlist.length+' saved',color:'#c13b78'},{to:'/cart',Icon:ShoppingCart,label:'Cart',value:cartCount+' items',color:'#d18a18'},{to:'/compare',Icon:Scale,label:'Compare',value:compare.length+' products',color:'#168b83'}].map(({to,Icon,label,value,color})=><Link key={to} to={to} className="flex min-h-[94px] flex-col justify-between rounded-xl border border-[#e9e9e9] bg-white p-3"><Icon size={19} style={{color}}/><span><strong className="block text-[12px] text-[#222]">{label}</strong><small className="text-[10px] text-[#777]">{value}</small></span></Link>)}
  </div>
  <Group title="SHOPPING & OFFERS">\n   <AccountLink to="/deals" Icon={Tag} title="Coupons & offers" subtitle="Browse current discounts and budget deals" color="#c13b78"/>\n  </Group>\n  <Group title="ORDERS & SUPPORT">
   <AccountLink to="/orders" Icon={PackageCheck} title="My orders" subtitle="Track, cancel and view order updates"/>
   <AccountLink to="/orders" Icon={RotateCcw} title="Returns & refunds" subtitle="Order-related assistance and status" color="#168b83"/>
   <AccountLink to="/contact" Icon={Headphones} title="Help centre" subtitle="Get help with shopping and orders" color="#d18a18"/>
  </Group>
  <Group title="ACCOUNT SETTINGS">
   <AccountLink to="/addresses" Icon={MapPin} title="Saved addresses" subtitle="Manage delivery addresses" color="#168b83"/>
   <AccountLink to="/privacy" Icon={ShieldCheck} title="Privacy & account information" subtitle="How STYLORA handles account and order data" color="#6b65b5"/>
   <AccountLink to="/terms" Icon={CreditCard} title="Terms & order information" subtitle="Payment availability, pricing and fulfilment terms" color="#d18a18"/>
  </Group>
  <button type="button" onClick={logout} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#e5e5e5] bg-white text-xs font-bold text-[#c03939] hover:bg-[#fff8f8]"><LogOut size={16}/> Sign out</button>
  <p className="mt-5 text-center text-[10px] text-[#999]">STYLORA · Shop smart. Spend less.</p>
 </section>;
}