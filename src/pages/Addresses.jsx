import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, Trash2, Home, Briefcase, Star, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { invokeCommerce } from '../lib/commerce';

const blank={name:'',phone:'',address_line1:'',address_line2:'',landmark:'',city:'',state:'',pincode:'',address_type:'Home',is_default:false};
function AddressForm({initial,onCancel,onSave,busy,error}){
 const [form,setForm]=useState(initial||blank);
 useEffect(()=>setForm(initial||blank),[initial]);
 function update(key,value){setForm(old=>({...old,[key]:value}))}
 return <form onSubmit={e=>{e.preventDefault();onSave(form)}} className="mt-5 rounded-xl border border-[#e5e5e5] bg-white p-4 sm:p-5">
  <h2 className="text-sm font-bold">{initial?.id?'Edit address':'Add a new address'}</h2>
  <div className="mt-3 grid gap-3 sm:grid-cols-2">
   {[
    ['name','Full name'],['phone','Mobile number'],['address_line1','House / Flat / Building'],['address_line2','Street / Area'],['landmark','Landmark (optional)'],['city','City'],['state','State'],['pincode','PIN code']
   ].map(([key,label])=><label key={key} className="text-[11px] font-semibold text-[#555]">{label}<input required={!['landmark'].includes(key)} inputMode={['phone','pincode'].includes(key)?'numeric':undefined} maxLength={key==='phone'?10:key==='pincode'?6:undefined} value={form[key]||''} onChange={e=>update(key,['phone','pincode'].includes(key)?e.target.value.replace(/\\D/g,''):e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] px-3 text-xs outline-none focus:border-[#2874c8]"/></label>)}
   <label className="text-[11px] font-semibold text-[#555]">Address type<select value={form.address_type} onChange={e=>update('address_type',e.target.value)} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] bg-white px-3 text-xs"><option>Home</option><option>Work</option><option>Other</option></select></label>
  </div>
  <label className="mt-3 flex items-center gap-2 text-xs text-[#444]"><input type="checkbox" checked={Boolean(form.is_default)} onChange={e=>update('is_default',e.target.checked)}/> Set as default delivery address</label>
  {error&&<p role="alert" className="mt-3 text-xs text-red-600">{error}</p>}
  <div className="mt-4 flex gap-2"><button disabled={busy} className="rounded-lg bg-[#2874c8] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50">{busy?'Saving…':'Save address'}</button><button type="button" onClick={onCancel} className="rounded-lg border border-[#ddd] px-4 py-2.5 text-xs font-bold">Cancel</button></div>
 </form>;
}
export default function Addresses(){
 const {user,loading:authLoading}=useAuth();
 const [items,setItems]=useState([]);
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState(false);
 const [show,setShow]=useState(false);
 const [editing,setEditing]=useState(null);
 const [error,setError]=useState('');
 const load=useCallback(async()=>{if(!user)return;setLoading(true);setError('');try{const data=await invokeCommerce({action:'list_addresses'});setItems(Array.isArray(data.addresses)?data.addresses:[])}catch(e){setError(e.message||'Could not load saved addresses.')}finally{setLoading(false)}},[user]);
 useEffect(()=>{load()},[load]);
 async function save(form){setBusy(true);setError('');try{await invokeCommerce({action:'save_address',addressId:editing?.id,address:form});setShow(false);setEditing(null);await load()}catch(e){setError(e.message||'Could not save this address.')}finally{setBusy(false)}}
 async function remove(id){if(!window.confirm('Delete this saved address?'))return;setBusy(true);setError('');try{await invokeCommerce({action:'delete_address',addressId:id});await load()}catch(e){setError(e.message||'Could not delete this address.')}finally{setBusy(false)}}
 async function makeDefault(id){setBusy(true);setError('');try{await invokeCommerce({action:'set_default_address',addressId:id});await load()}catch(e){setError(e.message||'Could not update the default address.')}finally{setBusy(false)}}
 if(authLoading)return <section className="container-wide py-16 text-center text-sm text-[#666]">Loading account…</section>;
 if(!user)return <Navigate to="/account?next=%2Faddresses" replace/>;
 return <section className="container-wide min-h-[60vh] max-w-3xl py-6 sm:py-9">
  <Link to="/account" className="inline-flex items-center gap-2 text-xs font-semibold text-[#2874c8]"><ArrowLeft size={14}/> Back to account</Link>
  <div className="mt-4 flex items-center justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-wider text-[#888]">Account settings</p><h1 className="mt-1 text-2xl font-bold">Saved addresses</h1></div><button onClick={()=>{setEditing(null);setShow(true);setError('')}} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2874c8] px-3 text-xs font-bold text-white"><Plus size={15}/> Add address</button></div>
  <p className="mt-2 text-xs leading-5 text-[#777]">Your addresses are securely associated with your signed-in STYLORA account and can be used on other devices.</p>
  {error&&!show&&<p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
  {show&&<AddressForm key={editing?.id||'new'} initial={editing||blank} onCancel={()=>{setShow(false);setEditing(null);setError('')}} onSave={save} busy={busy} error={error}/>}
  {loading?<div className="py-12 text-center text-sm text-[#777]"><RefreshCw size={18} className="mx-auto mb-2 animate-spin"/>Loading saved addresses…</div>:<div className="mt-5 space-y-3">{items.length?items.map(item=><article key={item.id} className="rounded-xl border border-[#e8e8e8] bg-white p-4"><div className="flex items-start gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f3f7fc] text-[#2874c8]">{item.address_type==='Work'?<Briefcase size={17}/>:<Home size={17}/>}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><strong className="text-xs">{item.address_type}</strong>{item.is_default&&<span className="rounded bg-[#edf7ef] px-2 py-0.5 text-[9px] font-bold text-[#287b46]">Default</span>}</div><p className="mt-1 text-xs font-semibold">{item.name} · {item.phone}</p><p className="mt-1 text-xs leading-5 text-[#666]">{[item.address_line1,item.address_line2,item.landmark,item.city,item.state,item.pincode].filter(Boolean).join(', ')}</p><div className="mt-3 flex flex-wrap gap-3 text-[10px] font-bold"><button disabled={busy||item.is_default} onClick={()=>makeDefault(item.id)} className="inline-flex items-center gap-1 text-[#2874c8] disabled:text-[#999]"><Star size={12}/> {item.is_default?'Default address':'Set as default'}</button><button disabled={busy} onClick={()=>{setEditing({...item,is_default:Boolean(item.is_default)});setShow(true);setError('')}} className="text-[#2874c8]">Edit</button><button disabled={busy} onClick={()=>remove(item.id)} className="inline-flex items-center gap-1 text-[#b33b3b]"><Trash2 size={12}/> Delete</button></div></div></div></article>):<div className="rounded-xl border border-dashed border-[#ddd] py-12 text-center"><MapPin size={27} className="mx-auto text-[#888]"/><h2 className="mt-3 text-sm font-bold">No saved addresses</h2><p className="mt-1 text-xs text-[#777]">Add your first delivery address.</p></div>}</div>}
 </section>;
}
