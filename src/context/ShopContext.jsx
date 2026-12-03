import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const ShopContext = createContext(null);
const STORAGE_KEY = 'stylora-wishlist-v1';
function readWishlist() { try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value.filter((id) => typeof id === 'string').slice(0, 200) : []; } catch { return []; } }
export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState(readWishlist); const [toast, setToast] = useState('');
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist)); } catch { /* Storage may be unavailable. */ } }, [wishlist]);
  useEffect(() => { if (!toast) return undefined; const timer = window.setTimeout(() => setToast(''), 2400); return () => window.clearTimeout(timer); }, [toast]);
  const value = useMemo(() => ({ wishlist, toast, toggleWishlist(id) { setWishlist((current) => { const exists = current.includes(id); setToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist'); return exists ? current.filter((item) => item !== id) : [...current, id]; }); }, notify(message) { setToast(message); } }), [wishlist, toast]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export function useShop() { const value = useContext(ShopContext); if (!value) throw new Error('useShop must be used inside ShopProvider'); return value; }
