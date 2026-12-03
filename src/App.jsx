import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Wishlist from './pages/Wishlist';
import ProductDetails from './pages/ProductDetails';
import Deals from './pages/Deals';
import InfoPages from './pages/InfoPages';
import StyleWizard from './components/assistant/StyleWizard';
import Cart from './pages/Cart';
import Compare from './pages/Compare';
import AuthPage from './pages/AuthPage';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import AdminPortal from './pages/AdminPortal';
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
  const isAdmin = pathname.startsWith('/prince/admin') || pathname.startsWith('/admin');
  return <><ScrollToTop/>{!isAdmin&&<Navbar/>}<main><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/discover" element={<Navigate to="/shop" replace/>}/>
    <Route path="/shop" element={<Shop/>}/>
    <Route path="/stylist" element={<StyleWizard/>}/>
    <Route path="/wishlist" element={<Wishlist/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/compare" element={<Compare/>}/>
    <Route path="/product/:id" element={<ProductDetails/>}/>
    <Route path="/deals" element={<Deals/>}/>
    <Route path="/account" element={<AuthPage/>}/>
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
  </Routes></main>{!isAdmin&&<Footer/>}{!isAdmin&&<Toast/>}</>;
}

export default function App() {
  return <BrowserRouter><AppShell/></BrowserRouter>;
}
