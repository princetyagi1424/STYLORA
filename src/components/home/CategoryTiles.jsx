import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';

const categories=[
  {name:'Women',detail:'Everyday looks',to:'/shop?audience=Women',match:p=>p.audience==='Women'},
  {name:'Men',detail:'Daily essentials',to:'/shop?audience=Men',match:p=>p.audience==='Men'},
  {name:'Bags',detail:'Carry it well',to:'/shop?category=Bags',match:p=>p.category==='Bags'},
  {name:'Footwear',detail:'Step out',to:'/shop?category=Footwear',match:p=>p.category==='Footwear'},
  {name:'Campus',detail:'Study & commute',to:'/shop?category=Backpacks',match:p=>p.category==='Backpacks'},
  {name:'Lifestyle',detail:'Little upgrades',to:'/shop?category=Home%20%26%20Kitchen',match:p=>p.category==='Home & Kitchen'}
];
export default function CategoryTiles(){
  const {products=[]}=useCatalog();
  return <section className="container-wide py-8 sm:py-12">
    <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">Find your corner</p><h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">Shop by category</h2></div><Link to="/shop" className="text-[11px] font-bold text-[#75494a] sm:text-xs">View all →</Link></div>
    <div className="hide-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible lg:grid-cols-6">
      {categories.map(({name,detail,to,match})=>{const product=products.find(p=>match(p)&&p.image);return <Link key={name} to={to} className="group w-[112px] shrink-0 sm:w-auto">
        <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#eee7e0] sm:rounded-[26px]">{product?.image?<img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={e=>{e.currentTarget.style.display='none'}}/>:<div className="grid h-full place-items-center text-3xl text-[#9c8175]">{name==='Women'?'✳':name==='Men'?'◈':name==='Bags'?'▱':name==='Footwear'?'⌁':name==='Campus'?'▤':'⌂'}</div>}<span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#43332e] shadow-sm"><ArrowUpRight size={14}/></span></div>
        <p className="mt-2 text-[12px] font-extrabold text-[#292321] sm:text-sm">{name}</p><p className="mt-0.5 text-[10px] text-[#8a7b72]">{detail}</p>
      </Link>})}
    </div>
  </section>;
}