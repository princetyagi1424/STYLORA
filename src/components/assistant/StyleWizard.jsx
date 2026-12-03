import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Wallet } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { formatPrice } from '../../utils/format';
import ProductCard from '../common/ProductCard';

const steps = [
  { key: 'audience', title: 'Who are you shopping for?', choices: ['Women', 'Men', 'All styles'] },
  { key: 'budget', title: 'What is your budget?', type: 'budget' },
  { key: 'style', title: 'Which style do you prefer?', choices: ['Casual', 'Minimal', 'Streetwear', 'Smart casual'] },
];

function findLooks(products, { audience, budget, style }) {
  const tops = products.filter((p)=>p.category==='Tops' && p.style.includes(style));
  const bottoms = products.filter((p)=>p.category==='Bottoms' && p.style.includes(style));
  const looks=[];
  for(const top of tops){
    for(const bottom of bottoms){
      const mixed=top.audience!==bottom.audience&&top.audience!=='Unisex'&&bottom.audience!=='Unisex';
      if(mixed)continue;
      const men=[top.audience,bottom.audience].every((v)=>v==='Men'||v==='Unisex');
      const women=[top.audience,bottom.audience].every((v)=>v==='Women'||v==='Unisex');
      if(audience==='Men'&&!men)continue;
      if(audience==='Women'&&!women)continue;
      const total=Number(top.onlinePrice)+Number(bottom.onlinePrice);
      if(total<=budget)looks.push({id:top.id+'-'+bottom.id,items:[top,bottom],total});
    }
  }
  return Array.from(new Map(looks.map((x)=>[x.id,x])).values()).sort((a,b)=>a.total-b.total).slice(0,3);
}

export default function StyleWizard() {
  const {products,loading}=useCatalog();
  const [step,setStep]=useState(0);
  const [answers,setAnswers]=useState({audience:'All styles',budget:1000,style:'Casual'});
  const [showResults,setShowResults]=useState(false);
  const current=steps[step];
  const looks=useMemo(()=>findLooks(products,answers),[products,answers]);
  function update(key,value){setAnswers((p)=>({...p,[key]:value}));}
  if(showResults){
    return <section className="container-wide py-8 sm:py-10"><button onClick={()=>{setShowResults(false);setStep(0);}} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b4c]"><ArrowLeft size={16}/> Change preferences</button><p className="eyebrow text-[#315b4c]">Options within your budget</p><h1 className="mt-2 text-3xl font-bold">Outfits you can try</h1><p className="mt-2 text-sm text-[#666]">{answers.audience} · {answers.style} · Budget {formatPrice(answers.budget)}</p>{loading?<p className="py-10 text-sm text-[#666]">Loading outfit ideas…</p>:looks.length?<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{looks.map((look)=><article key={look.id} className="rounded-lg border border-[#e7e7e7] bg-white p-3"><p className="text-sm font-bold">Outfit option</p><div className="mt-3 grid grid-cols-2 gap-2">{look.items.map((item)=><ProductCard key={item.id} product={item}/>)}</div><div className="mt-3 border-t border-[#eee] pt-3"><span className="text-xs text-[#666]">Online payment total</span><strong className="mt-1 block text-xl">{formatPrice(look.total)}</strong><small className="text-[10px] text-[#777]">COD total may differ.</small></div></article>)}</div>:<div className="mt-6 rounded-lg border border-[#e7e7e7] p-6"><p className="font-bold">No complete outfit found within this budget.</p><p className="mt-1 text-sm text-[#666]">Increase your budget or choose another style.</p><button onClick={()=>setShowResults(false)} className="btn-primary mt-4">Change preferences</button></div>}</section>;
  }
  return <section className="container-wide py-8 sm:py-10"><div className="mx-auto max-w-2xl"><p className="eyebrow text-[#315b4c]">Simple outfit finder</p><h1 className="mt-2 text-3xl font-bold">Build an outfit within your budget</h1><p className="mt-2 text-sm text-[#666]">Just 3 quick steps. No account required.</p><div className="my-6 flex gap-1.5">{steps.map((s,i)=><div key={s.key} className={'h-1.5 flex-1 rounded '+(i<=step?'bg-[#315b4c]':'bg-[#e5e5e5]')}/>)}</div><div className="rounded-lg border border-[#e7e7e7] bg-white p-5 sm:p-7"><p className="text-xs font-bold text-[#315b4c]">STEP {step+1} OF {steps.length}</p><h2 className="mt-3 text-xl font-bold">{current.title}</h2>{current.type==='budget'?<div className="mt-6"><div className="flex items-center justify-between"><span className="text-sm text-[#555]">Total budget</span><strong className="text-2xl">{formatPrice(answers.budget)}</strong></div><input type="range" min="300" max="10000" step="50" value={answers.budget} onChange={(e)=>update('budget',Number(e.target.value))} className="mt-5 w-full accent-[#315b4c]" aria-label="Total outfit budget"/><div className="mt-4 flex flex-wrap gap-2">{[500,1000,2000].map((n)=><button key={n} onClick={()=>update('budget',n)} className="pill">{formatPrice(n)}</button>)}</div></div>:<div className="mt-5 grid gap-2 sm:grid-cols-2">{current.choices.map((choice)=>{const active=answers[current.key]===choice;return <button key={choice} onClick={()=>update(current.key,choice)} aria-pressed={active} className={'flex min-h-12 items-center justify-between rounded-md border px-4 py-3 text-left text-sm font-semibold '+(active?'border-[#315b4c] bg-[#edf4f0] text-[#315b4c]':'border-[#e2e2e2]')}>{choice}{active&&<Check size={17}/>}</button>})}</div>}<div className="mt-7 flex items-center justify-between border-t border-[#eee] pt-5"><button onClick={()=>setStep((n)=>Math.max(0,n-1))} disabled={step===0} className="btn-outline disabled:opacity-40"><ArrowLeft size={15}/> Back</button><button onClick={()=>step===steps.length-1?setShowResults(true):setStep((n)=>n+1)} className="btn-primary">{step===steps.length-1?'Show outfits':'Continue'}<ArrowRight size={15}/></button></div></div><p className="mt-4 flex items-center gap-2 text-[11px] text-[#777]"><Wallet size={14}/> Prices reflect your selected STYLORA payment option.</p></div></section>;
}
