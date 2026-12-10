import { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard, MapPin, PackageCheck, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useCatalog } from '../context/CatalogContext';
import { invokeCommerce } from '../lib/commerce';
import { formatPrice } from '../utils/format';

export default function Checkout() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { cart, clearCart, removeFromCart, checkoutItems, clearCheckout } = useShop();
  const { products, loading, onlinePaymentsEnabled } = useCatalog();
  const [params] = useSearchParams();
  const isCartCheckout = params.get('source') === 'cart';
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [form, setForm] = useState({
    name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: user?.user_metadata?.phone || '',
    address1: '',
    street: '',
    address2: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [saveAddress, setSaveAddress] = useState(false);

  const checkoutSource = isCartCheckout ? cart : (checkoutItems.length ? checkoutItems : cart);
  const items = useMemo(() => checkoutSource.map((entry) => ({
    id: entry.id,
    quantity: entry.quantity,
    product: products.find((p) => p.id === entry.id),
  })).filter((entry) => entry.product), [checkoutSource, products]);

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      name: current.name || user.displayName || '',
      email: user.email || current.email,
      phone: current.phone || user.user_metadata?.phone || '',
    }));
  }, [user]);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    invokeCommerce({ action: 'list_addresses' }).then((data) => {
      if (!active) return;
      const addresses = Array.isArray(data.addresses) ? data.addresses : [];
      setSavedAddresses(addresses);
      const preferred = addresses.find((address) => address.is_default) || addresses[0];
      if (!preferred) return;
      setSelectedAddressId(preferred.id);
      setForm((current) => current.address1 ? current : ({
        ...current,
        name: current.name || preferred.name || '',
        phone: current.phone || preferred.phone || '',
        address1: preferred.address_line1 || '',
        street: preferred.address_line2 || '',
        address2: preferred.landmark || '',
        city: preferred.city || '',
        state: preferred.state || '',
        pincode: preferred.pincode || '',
      }));
    }).catch(() => {});
    return () => { active = false; };
  }, [user]);
  const onlineTotal = items.reduce((sum, item) => sum + Number(item.product.onlinePrice ?? item.product.price) * item.quantity, 0);
  const codTotal = items.reduce((sum, item) => sum + Number(item.product.codPrice ?? item.product.onlinePrice ?? item.product.price) * item.quantity, 0);
  const total = paymentMethod === 'cod' ? codTotal : onlineTotal;

  function update(key, value) { setForm((prev) => ({ ...prev, [key]: value })); }

  async function loadRazorpayScript() {
    if (window.Razorpay) return true;
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      if (!user) { navigate('/account?next=/checkout'); return; }
      if (!items.length) { setError('Your cart is empty. Add a product before checkout.'); return; }
      if (saveAddress && !selectedAddressId) {
        await invokeCommerce({ action: 'save_address', address: { name: form.name, phone: form.phone, address_line1: form.address1, address_line2: form.street, landmark: form.address2, city: form.city, state: form.state, pincode: form.pincode, address_type: 'Home', is_default: savedAddresses.length === 0 } });
      }
      const data = await invokeCommerce({
          action: 'place_order',
          paymentMethod,
          items: items.map(({id,quantity}) => ({id,quantity})),
          customer: {
            ...form,
            email: user.email || form.email,
            address1: [form.address1, form.street].map((part) => part.trim()).filter(Boolean).join(', '),
            address2: form.address2,
          },
      });
      if (data?.error) throw new Error(data.error);
      if (!data?.order?.order_number) throw new Error('The order service did not return a valid order confirmation. Please retry.');

      if (paymentMethod === 'cod') {
        if (isCartCheckout) clearCart();
        else items.forEach((item) => removeFromCart(item.id));
        clearCheckout();
        navigate('/orders?placed=' + encodeURIComponent(data.order.order_number), { replace: true });
        return;
      }

      const ready = await loadRazorpayScript();
      if (!ready || !window.Razorpay) throw new Error('Payment checkout could not load. Contact STYLORA support before retrying.');
      const options = {
        key: data.razorpay.keyId,
        amount: data.razorpay.amount,
        currency: data.razorpay.currency,
        name: 'STYLORA',
        description: 'STYLORA order ' + data.order.order_number,
        order_id: data.razorpay.orderId,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#875d57' },
        handler: async (response) => {
          try {
            const verified = await invokeCommerce({ action: 'verify_payment', orderId: data.order.id, ...response });
            if (!verified?.ok) throw new Error(verified?.error || 'Payment verification failed.');
            if (isCartCheckout) clearCart();
            else items.forEach((item) => removeFromCart(item.id));
            clearCheckout();
            navigate('/orders?placed=' + encodeURIComponent(data.order.order_number), { replace: true });
          } catch (e) {
            setError(e.message || 'Payment received, but confirmation is pending. Contact support with order ' + data.order.order_number + '.');
          }
        },
        modal: {
          ondismiss: () => setNotice('Payment window closed. Your order is not confirmed until the payment is completed.'),
        },
      };
      const checkout = new window.Razorpay(options);
      checkout.on('payment.failed', (response) => setError(response.error?.description || 'Payment failed. You can retry from checkout.'));
      checkout.open();
    } catch (e) {
      setError(e.message || 'Could not place your order. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (authLoading || loading) return <section className="container-wide py-16 text-center text-sm text-[#666]">Preparing your secure checkout…</section>;
  if (!user && items.length) {
    const checkoutPath = '/checkout?source=' + (isCartCheckout ? 'cart' : 'buy');
    return <Navigate to={'/account?next=' + encodeURIComponent(checkoutPath)} replace />;
  }

  return (
    <section className="container-wide py-7 sm:py-10">
      <Link to="/cart" className="inline-flex items-center gap-2 text-xs font-semibold text-[#875d57]"><ArrowLeft size={14}/> Back to cart</Link>
      <p className="eyebrow mt-5 text-[#875d57]">Secure order</p>
      <h1 className="mt-2 text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-sm text-[#666]">Your order will be arranged by STYLORA. The supplier and product-source details stay with the admin team.</p>

      {!items.length ? <div className="mt-8 rounded-xl border border-[#e8e8e8] p-8 text-center"><PackageCheck size={30} className="mx-auto text-[#875d57]"/><h2 className="mt-3 font-bold">Your cart is empty</h2><Link to="/shop" className="btn-primary mt-4">Browse products</Link></div> : (
      <form onSubmit={submit} className="mt-7 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <section className="rounded-xl border border-[#e8e8e8] bg-white p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-base font-bold"><MapPin size={17} className="text-[#875d57]"/> Delivery details</h2>
            <p className="mt-1 text-xs leading-5 text-[#777]">Please enter a complete Indian delivery address. Your Google account email is used for order updates.</p>
            {savedAddresses.length > 0 && <label className="mt-4 block text-xs font-semibold text-[#555]">Use a saved address
              <select value={selectedAddressId} onChange={(event) => {
                const selected = savedAddresses.find((address) => address.id === event.target.value);
                setSelectedAddressId(event.target.value);
                if (selected) setForm((current) => ({ ...current, name: selected.name, phone: selected.phone, address1: selected.address_line1, street: selected.address_line2 || '', address2: selected.landmark || '', city: selected.city, state: selected.state, pincode: selected.pincode }));
                else setForm((current) => ({ ...current, address1: '', street: '', address2: '', city: '', state: '', pincode: '' }));
              }} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] bg-white px-3 text-sm">
                <option value="">Enter a new address</option>
                {savedAddresses.map((address) => <option key={address.id} value={address.id}>{address.address_type} · {address.address_line1}, {address.city}{address.is_default ? ' · Default' : ''}</option>)}
              </select>
            </label>}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#555]">Full name<input required value={form.name} onChange={e=>update('name',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="name"/></label>
              <label className="text-xs font-semibold text-[#555]">Mobile number<input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={e=>update('phone',e.target.value.replace(/\D/g,'').slice(0,10))} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="tel"/></label>
              <label className="text-xs font-semibold text-[#555] sm:col-span-2">Account email<input required type="email" value={user.email || form.email} readOnly className="mt-1 h-11 w-full rounded-lg border border-[#ddd] bg-[#f7f8f7] px-3 text-sm text-[#555]" autoComplete="email"/></label>
              <label className="text-xs font-semibold text-[#555] sm:col-span-2">House / Flat / Building number<input required value={form.address1} onChange={e=>update('address1',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="address-line1" placeholder="House no., flat, building"/></label>
              <label className="text-xs font-semibold text-[#555] sm:col-span-2">Street / Road / Area / Locality<input required value={form.street} onChange={e=>update('street',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="address-level3" placeholder="Street, road, colony or locality"/></label>
              <label className="text-xs font-semibold text-[#555] sm:col-span-2">Landmark (optional)<input value={form.address2} onChange={e=>update('address2',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" placeholder="Nearby landmark"/></label>
              <label className="text-xs font-semibold text-[#555]">City<input required value={form.city} onChange={e=>update('city',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="address-level2"/></label>
              <label className="text-xs font-semibold text-[#555]">State<input required value={form.state} onChange={e=>update('state',e.target.value)} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="address-level1"/></label>
              <label className="text-xs font-semibold text-[#555]">PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={form.pincode} onChange={e=>update('pincode',e.target.value.replace(/\D/g,'').slice(0,6))} className="mt-1 h-11 w-full rounded-lg border border-[#ddd] px-3 text-sm" autoComplete="postal-code"/></label>
            </div>
            <label className="mt-4 flex items-center gap-2 text-xs text-[#555]"><input type="checkbox" checked={saveAddress} onChange={(event) => setSaveAddress(event.target.checked)} disabled={Boolean(selectedAddressId)}/> Save this address to my STYLORA account for next time</label>
            <Link to="/addresses" className="mt-2 inline-block text-[11px] font-semibold text-[#2874c8]">Manage saved addresses</Link>
          </section>

          <section className="rounded-xl border border-[#e8e8e8] bg-white p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-base font-bold"><CreditCard size={17} className="text-[#875d57]"/> Payment method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={()=>setPaymentMethod('cod')} aria-pressed={paymentMethod==='cod'} className={'rounded-xl border p-4 text-left '+(paymentMethod==='cod'?'border-[#875d57] bg-[#f4eae5]':'border-[#ddd]')}>
                <span className="flex items-center justify-between text-sm font-bold">Cash on delivery {paymentMethod==='cod'&&<CheckCircle2 size={17}/>}</span><strong className="mt-2 block text-xl">{formatPrice(codTotal)}</strong><small className="mt-1 block text-[10px] text-[#666]">10% STYLORA service margin</small>
              </button>
              <button type="button" disabled={!onlinePaymentsEnabled} onClick={()=>setPaymentMethod('online')} aria-pressed={paymentMethod==='online'} className={'rounded-xl border p-4 text-left disabled:cursor-not-allowed disabled:opacity-50 '+(paymentMethod==='online'?'border-[#875d57] bg-[#f4eae5]':'border-[#ddd]')}>
                <span className="flex items-center justify-between text-sm font-bold">Online payment {paymentMethod==='online'&&<CheckCircle2 size={17}/>}</span><strong className="mt-2 block text-xl">{formatPrice(onlineTotal)}</strong><small className="mt-1 block text-[10px] text-[#666]">{onlinePaymentsEnabled?'7% service margin':'Online payment setup pending'}</small>
              </button>
            </div>
            {!onlinePaymentsEnabled&&<p className="mt-3 text-[11px] leading-5 text-[#777]">Online checkout is temporarily unavailable until STYLORA completes its payment-provider setup. COD can still be selected.</p>}
          </section>
          {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
          {notice&&<p role="status" className="rounded-lg bg-[#f4eae5] p-3 text-xs text-[#875d57]">{notice}</p>}
        </div>

        <aside className="h-fit rounded-xl border border-[#e8e8e8] bg-[#fafbfa] p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Your order</h2>
          <div className="mt-4 space-y-3">{items.map(({product,quantity})=><div key={product.id} className="flex items-start justify-between gap-3 text-xs"><span className="min-w-0">{product.name} × {quantity}</span><strong className="shrink-0">{formatPrice((paymentMethod==='cod'?product.codPrice:product.onlinePrice)*quantity)}</strong></div>)}</div>
          <div className="mt-4 flex justify-between border-t border-[#e4e4e4] pt-4 text-sm"><span className="font-semibold">Total payable</span><strong className="text-xl">{formatPrice(total)}</strong></div>
          <p className="mt-2 text-[10px] leading-5 text-[#777]">Delivery fee, if any, is confirmed by the admin before fulfilment. The admin will verify the supplier's current price and availability before buying.</p>
          <button type="submit" disabled={busy||!items.length|| (paymentMethod==='online'&&!onlinePaymentsEnabled)} className="btn-primary mt-5 w-full disabled:opacity-50">{busy?'Please wait…':paymentMethod==='cod'?'Place COD order':'Continue to payment'} <Truck size={15}/></button>
          <Link to="/orders" className="mt-3 block text-center text-xs font-semibold text-[#875d57]">View my orders</Link>
        </aside>
      </form>
      )}
    </section>
  );
}
