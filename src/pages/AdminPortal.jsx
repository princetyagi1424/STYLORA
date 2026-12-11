import { Link } from 'react-router-dom';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShieldCheck, LogOut, RefreshCw, Search, Package, Clock3, Truck, MapPin, CheckCircle2, CreditCard, ExternalLink, ClipboardList, AlertTriangle, Download } from 'lucide-react';
import { adminApiUrl } from '../lib/supabase';
import { formatPrice } from '../utils/format';

const TOKEN_KEY = 'stylora_admin_session';
const TABS = [
  {key:'pending',label:'Pending purchase'},
  {key:'awaiting',label:'Awaiting payment'},
  {key:'ordered_from_supplier',label:'Ordered'},
  {key:'on_the_way',label:'On the way'},
  {key:'near_hub',label:'Near hub'},
  {key:'delivered',label:'Delivered'},
  {key:'cancelled',label:'Cancelled'},
  {key:'all',label:'All orders'},
];
const STATUS_LABELS = {
  pending:'Pending purchase',
  ordered_from_supplier:'Ordered from supplier',
  on_the_way:'On the way',
  near_hub:'At nearby hub',
  delivered:'Delivered',
  cancelled:'Cancelled',
};
const NEXT_STATUS = [
  {value:'ordered_from_supplier',label:'Mark ordered from supplier'},
  {value:'on_the_way',label:'Mark on the way'},
  {value:'near_hub',label:'Mark at nearby hub'},
  {value:'delivered',label:'Mark delivered'},
];

function Stat({label,value,Icon}) {
  return <div className="rounded-xl border border-[#e6e8e6] bg-white p-4"><div className="flex items-center justify-between"><span className="text-xs text-[#666]">{label}</span><Icon size={17} className="text-[#315b4c]"/></div><strong className="mt-2 block text-2xl">{value}</strong></div>;
}

export default function AdminPortal() {
  const [token,setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [loginBusy,setLoginBusy] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [orders,setOrders] = useState([]);
  const [stats,setStats] = useState({});
  const [tab,setTab] = useState('pending');
  const [search,setSearch] = useState('');
  const [selectedId,setSelectedId] = useState('');
  const [tracking,setTracking] = useState('');
  const [adminNote,setAdminNote] = useState('');
  const [statusMessage,setStatusMessage] = useState('');
  const [adminInstallPrompt,setAdminInstallPrompt] = useState(null);
  const [adminInstalled,setAdminInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches && new URLSearchParams(window.location.search).get('source') === 'admin-app');
  const [installHelp,setInstallHelp] = useState(false);

  useEffect(() => {
    const manifestLink = document.querySelector('link[rel="manifest"]');
    const previousHref = manifestLink?.getAttribute('href');
    if (manifestLink) manifestLink.setAttribute('href', '/admin-manifest.webmanifest');
    const capture = (event) => { event.preventDefault(); setAdminInstallPrompt(event); };
    const installed = () => { setAdminInstalled(true); setAdminInstallPrompt(null); };
    window.addEventListener('beforeinstallprompt', capture);
    window.addEventListener('appinstalled', installed);
    return () => {
      window.removeEventListener('beforeinstallprompt', capture);
      window.removeEventListener('appinstalled', installed);
      if (manifestLink && previousHref) manifestLink.setAttribute('href', previousHref);
    };
  }, []);

  async function installAdminPortal() {
    if (adminInstallPrompt) {
      adminInstallPrompt.prompt();
      const choice = await adminInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') setAdminInstalled(true);
      setAdminInstallPrompt(null);
      return;
    }
    setInstallHelp(true);
  }

  const api = useCallback(async (payload, authToken = token) => {
    if (!adminApiUrl) throw new Error('Admin service is not configured.');
    const response = await fetch(adminApiUrl,{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'apikey':import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '',
        ...(authToken ? {Authorization:'Bearer '+authToken} : {}),
      },
      body:JSON.stringify(payload),
    });
    const result = await response.json().catch(()=>({}));
    if (!response.ok || result.error) {
      if (response.status===401 && authToken) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken('');
      }
      throw new Error(result.error || 'Admin request failed.');
    }
    return result;
  },[token]);

  const loadOrders = useCallback(async (silent=false) => {
    if (!token) return;
    if (!silent) setBusy(true);
    try {
      const result = await api({action:'stats'});
      setOrders(result.orders || []);
      setStats(result.stats || {});
      setError('');
      setSelectedId((old) => old && (result.orders||[]).some((o)=>o.id===old) ? old : '');
    } catch(e) {
      setError(e.message || 'Could not load orders.');
    } finally {
      if (!silent) setBusy(false);
    }
  },[api,token]);

  useEffect(() => {
    if (!token) return undefined;
    loadOrders();
    const interval=window.setInterval(()=>loadOrders(true),20000);
    return ()=>window.clearInterval(interval);
  },[token,loadOrders]);

  const awaitingOrders = orders.filter((o)=>o.payment_method==='online' && o.payment_status==='pending');
  const readyOrders = orders.filter((o)=>o.order_status==='pending' && (o.payment_status==='cod_due' || o.payment_status==='paid'));
  const visibleOrders = useMemo(()=>{
    let list=orders;
    if(tab==='awaiting') list=awaitingOrders;
    else if(tab==='pending') list=readyOrders;
    else if(tab!=='all') list=orders.filter((o)=>o.order_status===tab);
    const term=search.trim().toLowerCase();
    if(term) list=list.filter((o)=>[
      o.order_number,o.customer_name,o.customer_email,o.customer_phone,o.city,o.pincode,
      ...(o.items||[]).map((item)=>item.product_name),
    ].join(' ').toLowerCase().includes(term));
    return list;
  },[orders,tab,search,awaitingOrders,readyOrders]);

  const selected=orders.find((o)=>o.id===selectedId)||null;

  async function login(event) {
    event.preventDefault();
    setLoginBusy(true); setError(''); setNotice('');
    try {
      const result=await api({action:'login',username:username.trim(),password},'');
      sessionStorage.setItem(TOKEN_KEY,result.token);
      setToken(result.token);
      setPassword('');
      setNotice('Admin sign-in successful.');
    } catch(e) {
      setError(e.message || 'Admin sign-in failed.');
    } finally {
      setLoginBusy(false);
    }
  }

  async function logout() {
    try { await api({action:'logout'}); } catch { /* Expired sessions are already invalid. */ }
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setOrders([]);
    setSelectedId('');
    setNotice('Admin signed out.');
  }

  async function changeStatus(status) {
    if(!selected) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await api({
        action:'update_status',
        orderId:selected.id,
        status,
        trackingReference:tracking,
        adminNote,
        message:statusMessage.trim() || undefined,
      });
      setStatusMessage('');
      setNotice('Customer order status updated.');
      await loadOrders(true);
    } catch(e) { setError(e.message); } finally { setBusy(false); }
  }

  async function markCOD() {
    if(!selected) return;
    setBusy(true); setError('');
    try {
      await api({action:'mark_cod_received',orderId:selected.id});
      setNotice('COD payment marked as received.');
      await loadOrders(true);
    } catch(e) { setError(e.message); } finally { setBusy(false); }
  }

  async function saveNote() {
    if(!selected) return;
    setBusy(true); setError('');
    try {
      await api({action:'add_note',orderId:selected.id,note:adminNote});
      setNotice('Admin note saved.');
      await loadOrders(true);
    } catch(e) { setError(e.message); } finally { setBusy(false); }
  }

  const installInstructions = installHelp ? <div className="fixed inset-0 z-[100] grid place-items-center bg-black/45 p-4"><button className="absolute inset-0" aria-label="Close install instructions" onClick={()=>setInstallHelp(false)}/><section role="dialog" aria-modal="true" className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"><h2 className="text-lg font-bold">Install STYLORA Admin</h2><p className="mt-2 text-xs leading-5 text-[#666]">On Android Chrome, open the browser menu and choose “Install app” or “Add to Home screen”. On iPhone Safari, tap Share → Add to Home Screen. On desktop Chrome or Edge, use the install icon in the address bar or browser menu.</p><button onClick={()=>setInstallHelp(false)} className="btn-primary mt-4 w-full">Close</button></section></div> : null;

  if(!token) {
    return (
      <>
      <section className="flex min-h-screen items-center justify-center bg-[#f4f6f4] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#e5e8e5] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4f0] text-[#315b4c]"><ShieldCheck size={24}/></div>
          <p className="eyebrow mt-5 text-[#315b4c]">STYLORA private workspace</p>
          <h1 className="mt-2 text-2xl font-bold">Admin portal</h1>
          <p className="mt-2 text-sm leading-6 text-[#666]">Sign in to manage customer orders, supplier purchases and delivery updates.</p>
          <form onSubmit={login} className="mt-6 space-y-4">
            <label className="block text-xs font-semibold text-[#555]">Admin ID<input required autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="Enter admin ID"/></label>
            <label className="block text-xs font-semibold text-[#555]">Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm outline-none focus:border-[#315b4c]" placeholder="Enter password"/></label>
            {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
            <button disabled={loginBusy} className="btn-primary w-full disabled:opacity-50">{loginBusy?'Checking…':'Sign in to admin'}</button>
          </form>
          <button type="button" onClick={installAdminPortal} disabled={adminInstalled} className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#315b4c] px-4 text-xs font-bold text-[#315b4c] disabled:opacity-60"><Download size={15}/>{adminInstalled ? 'Admin portal installed' : 'Download / Install Admin Portal'}</button>
          <div className="mt-5 rounded-lg bg-[#f7f8f7] p-3 text-[10px] leading-5 text-[#777]">Private admin access. Login attempts are rate-limited and the session expires automatically after 8 hours.</div>
          <Link to="/" className="mt-5 block text-center text-xs font-semibold text-[#315b4c]">← Return to customer website</Link>
        </div>
      </section>
      {installInstructions}
      </>
    );
  }

  return (
    <>
    <section className="min-h-screen bg-[#f4f6f4]">
      <header className="sticky top-0 z-30 border-b border-[#e4e7e4] bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-lg bg-[#315b4c] text-white"><ClipboardList size={19}/></div><div><strong className="block text-base">STYLORA Admin</strong><span className="text-[10px] text-[#777]">Orders & fulfilment</span></div></div>
          <div className="flex items-center gap-2"><button type="button" onClick={installAdminPortal} disabled={adminInstalled} className="btn-outline min-h-9 px-3 text-xs disabled:opacity-60"><Download size={13}/>{adminInstalled?'Installed':'Install'}</button><Link to="/" className="hidden text-xs font-semibold text-[#315b4c] sm:inline">Customer website</Link><button onClick={loadOrders} disabled={busy} className="btn-outline min-h-9 px-3 text-xs"><RefreshCw size={13}/> Refresh</button><button onClick={logout} className="btn-outline min-h-9 px-3 text-xs"><LogOut size={13}/> Logout</button></div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow text-[#315b4c]">Operations dashboard</p><h1 className="mt-1 text-2xl font-bold">Order management</h1><p className="mt-1 text-xs text-[#666]">New paid/COD orders arrive in Pending purchase. Customer updates sync automatically.</p></div><span className="rounded-full bg-[#edf4f0] px-3 py-1 text-[10px] font-bold text-[#315b4c]">Private admin session</span></div>
        {error&&<p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
        {notice&&<p role="status" className="mt-4 rounded-lg bg-[#edf4f0] p-3 text-xs text-[#315b4c]">{notice}</p>}

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          <Stat label="Total orders" value={stats.total||0} Icon={Package}/>
          <Stat label="Pending purchase" value={readyOrders.length} Icon={Clock3}/>
          <Stat label="Awaiting payment" value={awaitingOrders.length} Icon={CreditCard}/>
          <Stat label="Ordered" value={stats.ordered||0} Icon={ClipboardList}/>
          <Stat label="On the way" value={stats.onTheWay||0} Icon={Truck}/>
          <Stat label="Near hub" value={stats.nearHub||0} Icon={MapPin}/>
          <Stat label="Delivered" value={stats.delivered||0} Icon={CheckCircle2}/>
        </div>

        <div className="mt-6 flex flex-col gap-4 xl:flex-row">
          <section className="min-w-0 flex-1 rounded-xl border border-[#e4e7e4] bg-white">
            <div className="border-b border-[#eee] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold">Orders</h2><div className="flex h-9 min-w-[200px] items-center gap-2 rounded-lg border border-[#ddd] px-3"><Search size={14} className="text-[#777]"/><input value={search} onChange={e=>setSearch(e.target.value)} className="w-full text-xs outline-none" placeholder="Search order or customer"/></div></div>
              <div className="hide-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">{TABS.map((item)=><button key={item.key} onClick={()=>{setTab(item.key);setSelectedId('');}} className={'shrink-0 rounded-full border px-3 py-2 text-[10px] font-bold '+(tab===item.key?'border-[#315b4c] bg-[#edf4f0] text-[#315b4c]':'border-[#e1e1e1] text-[#666]')}>{item.label}</button>)}</div>
            </div>
            <div className="divide-y divide-[#eee]">
              {visibleOrders.length?visibleOrders.map((order)=><button key={order.id} onClick={()=>{setSelectedId(order.id);setTracking(order.tracking_reference||'');setAdminNote(order.admin_note||'');}} className={'block w-full p-4 text-left hover:bg-[#fafbfa] '+(selectedId===order.id?'bg-[#f6faf7]':'')}>
                <div className="flex flex-wrap items-start justify-between gap-2"><div><strong className="text-sm">{order.order_number}</strong><p className="mt-1 text-xs text-[#555]">{order.customer_name} · {order.customer_phone}</p><p className="mt-1 text-[10px] text-[#888]">{(order.items||[]).length} item type(s) · {new Date(order.created_at).toLocaleString('en-IN')}</p></div><div className="text-right"><strong className="text-sm">{formatPrice(order.grand_total)}</strong><p className="mt-1 text-[10px] text-[#777]">{order.payment_method==='cod'?'COD':'Online'} · {order.payment_status}</p><span className="mt-2 inline-block rounded-full bg-[#edf4f0] px-2 py-1 text-[9px] font-bold text-[#315b4c]">{order.order_status==='pending'&&order.payment_status==='pending'?'Awaiting payment':STATUS_LABELS[order.order_status]||order.order_status}</span></div></div>
              </button>):<div className="p-10 text-center"><Package size={26} className="mx-auto text-[#aaa]"/><p className="mt-2 text-sm font-semibold">No orders in this section</p><p className="mt-1 text-xs text-[#888]">New orders will appear here automatically.</p></div>}
            </div>
          </section>

          <aside className="h-fit w-full rounded-xl border border-[#e4e7e4] bg-white xl:sticky xl:top-24 xl:w-[460px]">
            {selected?<>
              <div className="border-b border-[#eee] p-4"><p className="eyebrow text-[#315b4c]">Order details</p><h2 className="mt-1 text-lg font-bold">{selected.order_number}</h2><p className="mt-1 text-xs text-[#666]">{STATUS_LABELS[selected.order_status]||selected.order_status}</p></div>
              <div className="max-h-[75vh] space-y-5 overflow-y-auto p-4">
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-[#777]">Customer & delivery</h3><p className="mt-2 text-sm font-semibold">{selected.customer_name}</p><p className="text-xs text-[#555]">{selected.customer_phone} · {selected.customer_email}</p><p className="mt-2 text-xs leading-5 text-[#555]">{selected.address_line1}{selected.address_line2?', '+selected.address_line2:''}<br/>{selected.city}, {selected.state} - {selected.pincode}</p></section>
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-[#777]">Supplier purchase links — admin only</h3><div className="mt-2 space-y-3">{(selected.items||[]).map((item)=><div key={item.id} className="rounded-lg border border-[#e7e7e7] p-3"><div className="flex gap-3"><img src={item.image_url} alt="" className="h-16 w-16 rounded-md bg-[#f4f5f4] object-contain"/><div className="min-w-0 flex-1"><p className="text-xs font-bold">{item.product_name}</p><p className="mt-1 text-[10px] text-[#666]">Qty: {item.quantity} · Supplier: {formatPrice(item.supplier_price)} each</p><p className="text-[10px] text-[#666]">Customer charged: {formatPrice(item.customer_unit_price)} each</p></div></div><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="rounded bg-[#f2f4f2] px-2 py-1 text-[9px] font-bold">{item.supplier_marketplace}</span><a href={item.supplier_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#315b4c]">Open supplier product <ExternalLink size={12}/></a></div></div>)}</div></section>
                <section className="rounded-lg bg-[#f7f8f7] p-3"><h3 className="text-xs font-bold">Payment & margin breakdown</h3><div className="mt-2 space-y-1 text-xs"><div className="flex justify-between"><span>Supplier total</span><strong>{formatPrice(selected.items_subtotal-selected.commission_total)}</strong></div><div className="flex justify-between"><span>STYLORA margin ({selected.commission_percent}%)</span><strong>{formatPrice(selected.commission_total)}</strong></div><div className="flex justify-between border-t border-[#e5e5e5] pt-2"><span className="font-bold">Customer total</span><strong>{formatPrice(selected.grand_total)}</strong></div><div className="flex justify-between pt-1"><span>Method / payment</span><strong>{selected.payment_method.toUpperCase()} / {selected.payment_status}</strong></div></div></section>
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-[#777]">Fulfilment & customer updates</h3><label className="mt-3 block text-xs font-semibold text-[#555]">Tracking reference<input value={tracking} onChange={e=>setTracking(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] px-3 text-xs" placeholder="Courier tracking ID (optional)"/></label><label className="mt-3 block text-xs font-semibold text-[#555]">Customer message for this update<input value={statusMessage} onChange={e=>setStatusMessage(e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] px-3 text-xs" placeholder="Optional message shown in My Orders"/></label>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {NEXT_STATUS.map((s)=><button key={s.value} disabled={busy||selected.order_status===s.value||selected.order_status==='delivered'||selected.order_status==='cancelled'||(selected.payment_method==='online'&&selected.payment_status!=='paid')} onClick={()=>changeStatus(s.value)} className="btn-primary w-full disabled:opacity-40">{s.label}</button>)}
                    {selected.payment_method==='cod'&&selected.payment_status==='cod_due'&&<button onClick={markCOD} disabled={busy} className="btn-outline w-full">Mark COD payment received</button>}
                  </div>
                  {selected.payment_method==='online'&&selected.payment_status!=='paid'&&<p className="mt-2 flex gap-2 text-[10px] leading-4 text-amber-700"><AlertTriangle size={13} className="shrink-0"/> Payment is not confirmed. Do not purchase from the supplier until payment is verified.</p>}
                  <label className="mt-4 block text-xs font-semibold text-[#555]">Private admin note<textarea value={adminNote} onChange={e=>setAdminNote(e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-[#ddd] p-3 text-xs" placeholder="Internal note (not shown to customer)"/></label><button onClick={saveNote} disabled={busy} className="btn-outline mt-2 w-full">Save private note</button>
                  {selected.order_status==='pending'&&selected.payment_method==='online'&&selected.payment_status==='pending'&&<p className="mt-3 text-[10px] leading-4 text-[#777]">This order is waiting for online payment, so the supplier links are visible for admin review but ordering is disabled.</p>}
                </section>
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-[#777]">Update history</h3><div className="mt-2 space-y-2">{(selected.events||[]).map((event)=> <div key={event.id} className="border-l-2 border-[#dfe9e1] pl-3"><p className="text-xs font-semibold">{event.status.replaceAll('_',' ')}</p><p className="text-[10px] text-[#666]">{event.message}</p><p className="text-[9px] text-[#888]">{new Date(event.created_at).toLocaleString('en-IN')}</p></div>)}</div></section>
              </div>
            </>:<div className="px-5 py-16 text-center"><Package size={32} className="mx-auto text-[#9aa39b]"/><h2 className="mt-3 font-bold">Select an order</h2><p className="mt-1 text-xs text-[#777]">Supplier purchase links, customer details and fulfilment controls will appear here.</p></div>}
          </aside>
        </div>
        <p className="mt-6 text-[10px] leading-5 text-[#777]">Admin portal refreshes orders every 20 seconds. Verify current supplier price, product variant and stock on the source store before buying. Order status is manually updated here and then appears in the customer’s My Orders page.</p>
      </main>
    </section>
    {installInstructions}
    </>
  );
}
