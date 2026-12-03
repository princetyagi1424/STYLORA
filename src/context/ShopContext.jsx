import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ShopContext = createContext(null);
const KEYS = {
  wishlist: 'stylora-wishlist-v2',
  cart: 'stylora-cart-v1',
  compare: 'stylora-compare-v1',
  checkout: 'stylora-checkout-v1',
};

function readArray(key, validate) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value.filter(validate) : [];
  } catch {
    return [];
  }
}

function readWishlist() {
  return readArray(KEYS.wishlist, (id) => typeof id === 'string').slice(0, 300);
}

function readCart() {
  return readArray(KEYS.cart, (item) => (
    item && typeof item.id === 'string' && Number.isFinite(Number(item.quantity)) && Number(item.quantity) > 0
  )).map((item) => ({ id: item.id, quantity: Math.min(10, Math.max(1, Math.floor(Number(item.quantity)))) })).slice(0, 100);
}

function readCompare() {
  return [...new Set(readArray(KEYS.compare, (id) => typeof id === 'string'))].slice(0, 4);
}

function readCheckout() {
  return readArray(KEYS.checkout, (item) => (
    item && typeof item.id === 'string' && Number.isFinite(Number(item.quantity)) && Number(item.quantity) > 0
  )).map((item) => ({ id: item.id, quantity: Math.min(10, Math.max(1, Math.floor(Number(item.quantity)))) })).slice(0, 20);
}

export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState(readWishlist);
  const [cart, setCart] = useState(readCart);
  const [compare, setCompare] = useState(readCompare);
  const [checkoutItems, setCheckoutItems] = useState(readCheckout);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try { localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist)); } catch { /* Storage may be unavailable. */ }
  }, [wishlist]);

  useEffect(() => {
    try { localStorage.setItem(KEYS.cart, JSON.stringify(cart)); } catch { /* Storage may be unavailable. */ }
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem(KEYS.compare, JSON.stringify(compare)); } catch { /* Storage may be unavailable. */ }
  }, [compare]);

  useEffect(() => {
    try { localStorage.setItem(KEYS.checkout, JSON.stringify(checkoutItems)); } catch { /* Storage may be unavailable. */ }
  }, [checkoutItems]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const value = useMemo(() => ({
    wishlist,
    cart,
    compare,
    checkoutItems,
    toast,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    toggleWishlist(id) {
      setWishlist((current) => {
        const exists = current.includes(id);
        setToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist');
        return exists ? current.filter((item) => item !== id) : [...current, id];
      });
    },
    beginCheckout(id) {
      setCheckoutItems([{ id, quantity: 1 }]);
      setToast('Product ready for checkout');
    },
    clearCheckout() {
      setCheckoutItems([]);
    },
    addToCart(id) {
      setCart((current) => {
        const exists = current.find((item) => item.id === id);
        if (exists) {
          return current.map((item) => item.id === id ? { ...item, quantity: Math.min(10, item.quantity + 1) } : item);
        }
        return [...current, { id, quantity: 1 }];
      });
      setToast('Added to your STYLORA cart');
    },
    updateCartQuantity(id, quantity) {
      const next = Math.floor(Number(quantity));
      if (next <= 0) {
        setCart((current) => current.filter((item) => item.id !== id));
        return;
      }
      setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.min(10, next) } : item));
    },
    removeFromCart(id) {
      setCart((current) => current.filter((item) => item.id !== id));
      setToast('Removed from your cart');
    },
    clearCart() {
      setCart([]);
    },
    toggleCompare(id) {
      setCompare((current) => {
        if (current.includes(id)) {
          setToast('Removed from comparison');
          return current.filter((item) => item !== id);
        }
        if (current.length >= 4) {
          setToast('Compare up to 4 products at a time');
          return current;
        }
        setToast('Added to comparison');
        return [...current, id];
      });
    },
    notify(message) { setToast(message); },
  }), [wishlist, cart, compare, checkoutItems, toast]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error('useShop must be used inside ShopProvider');
  return value;
}
