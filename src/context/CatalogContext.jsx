import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [onlinePaymentsEnabled, setOnlinePaymentsEnabled] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!supabase) {
      setError('The catalogue service is temporarily unavailable. Please try again later.');
      setLoading(false);
      return false;
    }
    if (!silent) setLoading(true);
    try {
      const { data, error: functionError } = await supabase.functions.invoke('public-catalog', { body: {} });
      if (functionError) throw functionError;
      if (!Array.isArray(data?.products)) throw new Error(data?.error || 'The catalogue returned an invalid response.');
      const normalized = data.products.map((item) => ({
        ...item,
        onlinePrice: Number(item.onlinePrice ?? item.price),
        codPrice: Number(item.codPrice ?? item.onlinePrice ?? item.price),
        price: Number(item.onlinePrice ?? item.price),
        rating: item.rating == null ? null : Number(item.rating),
        reviews: item.reviews == null ? 0 : Number(item.reviews),
      })).filter((item) => item.id && item.name && Number.isFinite(item.onlinePrice) && item.onlinePrice >= 0);
      setProducts(normalized);
      setOnlinePaymentsEnabled(Boolean(data.onlinePaymentsEnabled));
      setLastUpdated(new Date().toISOString());
      setError('');
      return true;
    } catch (cause) {
      setError(cause?.message || 'Could not load the product catalogue.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const value = useMemo(() => ({
    products, loading, error, refresh, onlinePaymentsEnabled, lastUpdated,
  }), [products, loading, error, refresh, onlinePaymentsEnabled, lastUpdated]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error('useCatalog must be used inside CatalogProvider');
  return value;
}