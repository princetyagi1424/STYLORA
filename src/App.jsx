import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Deals = lazy(() => import('./pages/Deals'));
const InfoPages = lazy(() => import('./pages/InfoPages'));
const StyleWizard = lazy(() => import('./components/assistant/StyleWizard'));
const Cart = lazy(() => import('./pages/Cart'));
const Compare = lazy(() => import('./pages/Compare'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const Addresses = lazy(() => import('./pages/Addresses'));
const Checkout = lazy(() => import('./pages/Checkout'));
const MyOrders = lazy(() => import('./pages/MyOrders'));
const AdminPortal = lazy(() => import('./pages/AdminPortal'));
import { useShop } from './context/ShopContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function Toast() {
  const { toast } = useShop();
  return toast ? <div role="status" aria-live="polite" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 border border-[#ded9cf] bg-[#20211f] px-5 py-3 text-xs text-white shadow-xl">{toast}</div> : null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const online = () => setIsOnline(true);
    const offline = () => setIsOnline(false);
    window.addEventListener('online', online);
    window.addEventListener('offline', offline);
    return () => { window.removeEventListener('online', online); window.removeEventListener('offline', offline); };
  }, []);
  const isAdmin = pathname.startsWith('/prince/admin') || pathname.startsWith('/admin');
  return <><ScrollToTop/>{!isAdmin&&<Navbar/>}{!isAdmin&&!isOnline&&<div role="status" className="bg-[#493b36] px-4 py-2 text-center text-[11px] font-semibold text-white">You’re offline. Saved pages may open, but shopping and order updates need an internet connection.</div>}<main><Suspense fallback={<div className="grid min-h-[45vh] place-items-center"><div className="flex items-center gap-3 text-xs font-semibold text-[#88766d]"><span className="h-5 w-5 animate-spin rounded-full border-2 border-[#e6d9d0] border-t-[#875d57]"/>Loading STYLORA…</div></div>}><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/discover" element={<Navigate to="/shop" replace/>}/>
    <Route path="/shop" element={<Shop/>}/>
    <Route path="/stylist" element={<StyleWizard/>}/>
    <Route path="/wishlist" element={<Wishlist/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/compare" element={<Compare/>}/>
    <Route path="/product/:id" element={<ProductDetails/>}/>
    <Route path="/deals" element={<Deals/>}/>
    <Route path="/account" element={<AccountPage/>}/>
    <Route path="/addresses" element={<Addresses/>}/>
    <Route path="/checkout" element={<Checkout/>}/>
    <Route path="/orders" element={<MyOrders/>}/>
    <Route path="/admin" element={<Navigate to="/prince/admin" replace/>}/>
    <Route path="/admin/*" element={<Navigate to="/prince/admin" replace/>}/>
    <Route path="/prince/admin" element={<AdminPortal/>}/> 
    <Route path="/about" element={<InfoPages/>}/>
    <Route path="/affiliate-disclosure" element={<InfoPages/>}/>
    <Route path="/privacy" element={<InfoPages/>}/>
    <Route path="/terms" element={<InfoPages/>}/>
    <Route path="/contact" element={<InfoPages/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Suspense></main>{!isAdmin&&<Footer/>}{!isAdmin&&<Toast/>}</>;
}

export default function App() {
  return <BrowserRouter><AppShell/></BrowserRouter>;
}
