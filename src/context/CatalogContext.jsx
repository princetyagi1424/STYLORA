import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [onlinePaymentsEnabled, setOnlinePaymentsEnabled] = useState(false);

  const refresh = useCallback(async () => {
    if (!supabase) {
      setError('Shopping service is not configured yet.');
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: functionError } = await supabase.functions.invoke('public-catalog', { body: {} });
    if (functionError || !data?.products) {
      setError(functionError?.message || data?.error || 'Could not load the product catalogue.');
      setLoading(false);
      return;
    }
    setOnlinePaymentsEnabled(Boolean(data.onlinePaymentsEnabled));
    setProducts(data.products.map((item) => ({
      ...item,
      price: Number(item.onlinePrice),
      codPrice: Number(item.codPrice),
    })));
    setError('');
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const value = useMemo(() => ({ products, loading, error, refresh, onlinePaymentsEnabled }), [products, loading, error, refresh, onlinePaymentsEnabled]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error('useCatalog must be used inside CatalogProvider');
  return value;
}
