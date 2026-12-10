import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, Trash2, Check, Home, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const KEY='stylora-address-book-v1';
const blank={name:'',phone:'',line1:'',line2:'',landmark:'',city:'',state:'',pincode:'',type:'Home'};
function read(){try{const value=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(value)?value:[]}catch{return []}}
export default function Addresses(){
 const {user}=useAuth();
 const [items,setItems]=useState(read);
 const [form,setForm]=useState(blank);
 const [editing,setEditing]=useState('');
 const [show,setShow]=useState(false);
 const [error,setError]=useState('');
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch{}},[items]);
 function save(e){e.preventDefault();setError('');if(!/^[0-9]{10}$/.test(form.phone)||!/^[0-9]{6}$/.test(form.pincode)){setError('Enter a valid 10-digit mobile number and 6-digit PIN code.');return}const entry={...form,id:editing||crypto.randomUUID()};setItems(old=>editing?old.map(x=>x.id===editing?entry:x):[entry,...old]);setShow(false);setEditing('');setForm(blank)}
 function edit(item){setForm({...item});setEditing(item.id);setShow(true)}
 function remove(id){if(window.confirm('Delete this saved address?'))setItems(old=>old.filter(x=>x.id!==id))}
 return <section className="container-wide min-h-[60vh] max-w-3xl py-6 sm:py-9">
  <Link to="/account" className="inline-flex items-center gap-2 text-xs font-semibold text-[#2874c8]"><ArrowLeft size={14}/> Back to account</Link>
  <div className="mt-4 flex items-center justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-wider text-[#888]">Account settings</p><h1 className="mt-1 text-2xl font-bold">Saved addresses</h1></div><button onClick={()=>{setForm(blank);setEditing('');setShow(true)}} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2874c8] px-3 text-xs font-bold text-white"><Plus size={15}/> Add address</button></div>
  <p className="mt-2 text-xs leading-5 text-[#777]">Addresses are stored in this browser on this device. They are not yet synced to your account across devices.</p>
  {show&&<form onSubmit={save} className="mt-5 rounded-xl border border-[#e5e5e5] bg-white p-4 sm:p-5">
   <h2 className="text-sm font-bold">{editing?'Edit address':'Add a new address'}</h2>
   <div className="mt-3 grid gap-3 sm:grid-cols-2">
    {[['name','Full name'],['phone','Mobile number'],['line1','House / Flat / Building'],['line2','Street / Area'],['landmark','Landmark (optional)'],['city','City'],['state','State'],['pincode','PIN code']].map(([key,label])=><label key={key} className="text-[11px] font-semibold text-[#555]">{label}<input required={!['landmark'].includes(key)} inputMode={['phone','pincode'].includes(key)?'numeric':undefined} maxLength={key==='phone'?10:key==='pincode'?6:undefined} value={form[key]} onChange={e=>setForm(v=>({...v,[key]:['phone','pincode'].includes(key)?e.target.value.replace(/\D/g,''):e.target.value}))} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] px-3 text-xs outline-none focus:border-[#2874c8]"/></label>)}
    <label className="text-[11px] font-semibold text-[#555]">Address type<select value={form.type} onChange={e=>setForm(v=>({...v,type:e.target.value}))} className="mt-1 h-10 w-full rounded-lg border border-[#ddd] bg-white px-3 text-xs"><option>Home</option><option>Work</option><option>Other</option></select></label>
   </div>
   {error&&<p role="alert" className="mt-3 text-xs text-red-600">{error}</p>}
   <div className="mt-4 flex gap-2"><button className="rounded-lg bg-[#2874c8] px-4 py-2.5 text-xs font-bold text-white">Save address</button><button type="button" onClick={()=>setShow(false)} className="rounded-lg border border-[#ddd] px-4 py-2.5 text-xs font-bold">Cancel</button></div>
  </form>}
  <div className="mt-5 space-y-3">{items.length?items.map(item=><article key={item.id} className="rounded-xl border border-[#e8e8e8] bg-white p-4"><div className="flex items-start gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f3f7fc] text-[#2874c8]">{item.type==='Work'?<Briefcase size={17}/>:<Home size={17}/>}</span><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><strong className="text-xs">{item.type}</strong>{item.id===items[0]?.id&&<span className="rounded bg-[#edf7ef] px-2 py-0.5 text-[9px] font-bold text-[#287b46]">Recently added</span>}</div><p className="mt-1 text-xs font-semibold">{item.name} · {item.phone}</p><p className="mt-1 text-xs leading-5 text-[#666]">{[item.line1,item.line2,item.landmark,item.city,item.state,item.pincode].filter(Boolean).join(', ')}</p></div><button onClick={()=>edit(item)} className="text-[10px] font-bold text-[#2874c8]">Edit</button><button onClick={()=>remove(item.id)} aria-label="Delete address" className="text-[#999]"><Trash2 size={15}/></button></div></article>):<div className="rounded-xl border border-dashed border-[#ddd] py-12 text-center"><MapPin size={27} className="mx-auto text-[#888]"/><h2 className="mt-3 text-sm font-bold">No saved addresses</h2><p className="mt-1 text-xs text-[#777]">Add an address to keep delivery details handy on this device.</p></div>}</div>
 </section>;
}