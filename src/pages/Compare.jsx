import { Link } from 'react-router-dom';
import { ArrowLeftRight, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../utils/format';

export default function Compare() {
  const { compare, toggleCompare } = useShop();
  const { products, loading } = useCatalog();
  const items = compare.map((id)=>products.find((p)=>p.id===id)).filter(Boolean);
  const rows = [
    ['Online payment',(p)=><strong className="text-base">{formatPrice(p.onlinePrice)}</strong>],
    ['Cash on delivery',(p)=><strong className="text-base">{formatPrice(p.codPrice)}</strong>],
    ['Category',(p)=>p.category],
    ['Brand',(p)=>p.brand||'As listed'],
    ['Rating',(p)=>p.rating?p.rating.toFixed(1)+' / 5':'Not listed'],
    ['Reviews',(p)=>p.reviews?Number(p.reviews).toLocaleString('en-IN'):'Not listed'],
    ['Audience',(p)=>p.audience],
    ['Colour',(p)=>p.color||'See product details'],
  ];
  return (
    <section className="container-wide min-h-[58vh] py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Make a confident choice</p><div className="mt-2 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold">Compare products</h1><p className="mt-1 text-sm text-[#666]">Compare up to four products side by side.</p></div><Link to="/shop" className="text-sm font-semibold text-[#315b4c]">Add products</Link></div>
      {loading?<p className="py-10 text-sm text-[#666]">Loading comparison…</p>:items.length?<div className="mt-6 overflow-x-auto rounded-xl border border-[#e8e8e8]"><table className="w-full min-w-[680px] border-collapse text-left text-sm"><thead><tr className="bg-[#f7f8f7]"><th className="w-36 p-3 text-xs font-bold uppercase tracking-wide text-[#666]">Details</th>{items.map((p)=><th key={p.id} className="min-w-44 p-3 align-top"><div className="flex items-start justify-between gap-2"><Link to={'/product/'+p.id} className="text-sm font-semibold leading-5 hover:text-[#315b4c]">{p.name}</Link><button onClick={()=>toggleCompare(p.id)} aria-label="Remove from comparison" className="shrink-0 rounded-full p-1"><X size={15}/></button></div><Link to={'/product/'+p.id} className="mt-3 block aspect-square max-w-44 overflow-hidden rounded-lg bg-white"><img src={p.image} alt={p.name} className="h-full w-full object-contain"/></Link></th>)}</tr></thead><tbody>{rows.map(([label,render])=><tr key={label} className="border-t border-[#ededed]"><th className="bg-[#fafbfa] p-3 text-xs font-semibold text-[#555]">{label}</th>{items.map((p)=><td key={p.id} className="p-3 text-xs text-[#444]">{render(p)}</td>)}</tr>)}<tr className="border-t border-[#ededed]"><th className="bg-[#fafbfa] p-3 text-xs font-semibold text-[#555]">Order</th>{items.map((p)=><td key={p.id} className="p-3"><Link to={'/product/'+p.id} className="inline-flex rounded-md bg-[#315b4c] px-3 py-2 text-xs font-bold text-white">View and order</Link></td>)}</tr></tbody></table></div>:<div className="mt-8 rounded-xl border border-dashed border-[#d8dcd8] px-5 py-14 text-center"><ArrowLeftRight size={34} className="mx-auto text-[#315b4c]"/><h2 className="mt-3 text-xl font-bold">Nothing to compare yet</h2><p className="mt-1 text-sm text-[#666]">Select Compare on up to four product cards.</p><Link to="/shop" className="btn-primary mt-5">Browse products</Link></div>}
    </section>
  );
}
