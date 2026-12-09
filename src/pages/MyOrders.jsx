import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PackageCheck, RefreshCw, Truck, CheckCircle2, Clock3, MapPin, Ban } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { invokeCommerce } from '../lib/commerce';
import { formatPrice } from '../utils/format';

const labels = {
  pending: 'Order received',
  ordered_from_supplier: 'Ordered from supplier',
  on_the_way: 'On the way',
  near_hub: 'At nearby hub',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};
const stages = ['pending','ordered_from_supplier','on_the_way','near_hub','delivered'];

export default function MyOrders() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyOrderId, setBusyOrderId] = useState('');

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (!user) { setLoading(false); return; }
    if (!silent) setLoading(true);
    try {
      const data = await invokeCommerce({ action: 'my_orders' });
      if (data?.error) throw new Error(data.error);
      setOrders(Array.isArray(data.orders) ? data.orders : []);
      setError('');
    } catch (cause) {
      setError(cause.message || 'Could not load your orders. Check your connection and retry.');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    if (!user) return undefined;
    const id = window.setInterval(() => refresh({ silent: true }), 20000);
    return () => window.clearInterval(id);
  }, [refresh, user]);

  async function cancelOrder(order) {
    if (!window.confirm('Cancel order ' + order.order_number + '?')) return;
    setBusyOrderId(order.id);
    setError('');
    try {
      const data = await invokeCommerce({ action: 'cancel_order', orderId: order.id });
      if (data?.error) throw new Error(data.error);
      await refresh();
    } catch (cause) {
      setError(cause.message || 'Could not cancel this order.');
    } finally {
      setBusyOrderId('');
    }
  }

  if (!user) return <section className="container-wide min-h-[55vh] py-16 text-center"><PackageCheck size={32} className="mx-auto text-[#875d57]"/><h1 className="mt-3 text-2xl font-bold">Sign in to view your orders</h1><Link to="/account?next=/orders" className="btn-primary mt-5">Sign in</Link></section>;

  return (
    <section className="container-wide min-h-[60vh] py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow text-[#875d57]">Your purchases</p><h1 className="mt-2 text-3xl font-bold">My Orders</h1><p className="mt-2 text-sm text-[#666]">Order updates refresh automatically while this page is open.</p></div><button onClick={()=>refresh()} disabled={loading} className="btn-outline"><RefreshCw size={14}/> Refresh</button></div>
      {params.get('placed')&&<p className="mt-5 rounded-xl bg-[#f4eae5] p-4 text-sm font-semibold text-[#875d57]">Order {params.get('placed')} received. You can follow its updates below.</p>}
      {error&&<p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
      {loading?<p className="py-14 text-center text-sm text-[#666]">Loading your orders…</p>:orders.length?(
        <div className="mt-6 space-y-4">
          {orders.map((order)=> {
            const current = stages.indexOf(order.order_status);
            const cancelled = order.order_status==='cancelled';
            return <article key={order.id} className="overflow-hidden rounded-xl border border-[#e7e7e7] bg-white">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eee] p-4">
                <div><p className="text-xs text-[#777]">Order number</p><strong>{order.order_number}</strong><p className="mt-1 text-[10px] text-[#777]">{new Date(order.created_at).toLocaleString('en-IN')}</p></div>
                <div className="text-right"><p className="text-lg font-bold">{formatPrice(order.grand_total)}</p><span className="text-[10px] text-[#666]">{order.payment_method==='cod'?'Cash on delivery':'Online payment'} · {order.payment_status==='paid'?'Paid':order.payment_status==='cod_due'?'Payment due on delivery':order.payment_status}</span></div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2 text-sm font-bold"><Truck size={17} className="text-[#875d57]"/>{labels[order.order_status]||order.order_status}</div><span className="rounded-full bg-[#f3f5f3] px-3 py-1 text-[10px] font-semibold text-[#555]">{order.order_status==='delivered'?'Completed':cancelled?'Cancelled':'In progress'}</span></div>
                {!cancelled&&<div className="mt-4 grid grid-cols-5 gap-1">{stages.map((stage,index)=><div key={stage} className="min-w-0"><div className={'h-1.5 rounded '+(index<=current?'bg-[#875d57]':'bg-[#e5e5e5]')}/><p className={'mt-2 text-center text-[9px] leading-3 '+(index===current?'font-bold text-[#875d57]':'text-[#777]')}>{labels[stage]}</p></div>)}</div>}
                {order.tracking_reference&&<p className="mt-3 flex items-center gap-2 text-xs text-[#555]"><MapPin size={13}/> Tracking reference: <strong>{order.tracking_reference}</strong></p>}
                {order.order_status==='pending'&&order.payment_status!=='paid'&&<button onClick={()=>cancelOrder(order)} disabled={busyOrderId===order.id} className="btn-outline mt-4 min-h-9 text-xs text-red-700"><Ban size={13}/>{busyOrderId===order.id?'Cancelling…':'Cancel order'}</button>}
                <div className="mt-4 space-y-2">{(order.items||[]).map((item)=><div key={item.product_id} className="flex items-center gap-3 rounded-lg bg-[#fafbfa] p-2"><img src={item.image_url} alt="" className="h-12 w-12 rounded-md bg-white object-contain"/><span className="min-w-0 flex-1 text-xs">{item.product_name} × {item.quantity}</span><strong className="text-xs">{formatPrice(Number(item.customer_unit_price)*item.quantity)}</strong></div>)}</div>
                <div className="mt-4 border-t border-[#eee] pt-3"><p className="mb-2 text-xs font-bold">Updates</p>{(order.events||[]).map((event,index)=><div key={index} className="flex gap-2 py-1.5 text-[11px]"><span className="mt-0.5 text-[#875d57]"><CheckCircle2 size={13}/></span><div><p className="font-semibold">{labels[event.status]||event.status.replaceAll('_',' ')}</p><p className="text-[#666]">{event.message}</p><p className="mt-0.5 text-[9px] text-[#888]">{new Date(event.created_at).toLocaleString('en-IN')}</p></div></div>)}</div>
              </div>
            </article>;
          })}
        </div>
      ):<div className="mt-8 rounded-xl border border-dashed border-[#ddd] px-5 py-14 text-center"><Clock3 size={30} className="mx-auto text-[#875d57]"/><h2 className="mt-3 text-lg font-bold">No orders yet</h2><p className="mt-1 text-sm text-[#666]">When you place an order, its updates will appear here.</p><Link to="/shop" className="btn-primary mt-5">Start shopping</Link></div>}
    </section>
  );
}
