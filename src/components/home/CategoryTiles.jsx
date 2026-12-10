import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';

const categories=[
  {name:'Women',detail:'Everyday looks',to:'/shop?audience=Women',match:p=>p.audience==='Women',tone:'#f2e4e6'},
  {name:'Men',detail:'Daily essentials',to:'/shop?audience=Men',match:p=>p.audience==='Men',tone:'#e8e5df'},
  {name:'Bags',detail:'Carry it well',to:'/shop?category=Bags',match:p=>p.category==='Bags',tone:'#eee5db'},
  {name:'Footwear',detail:'Step out',to:'/shop?category=Footwear',match:p=>p.category==='Footwear',tone:'#e9e6df'},
  {name:'Campus',detail:'Study & commute',to:'/shop?category=Backpacks',match:p=>p.category==='Backpacks',tone:'#e9e2dc'},
  {name:'Accessories',detail:'Finishing touches',to:'/shop?category=Accessories',match:p=>p.category==='Accessories',tone:'#f0e2e7'}
];
export default function CategoryTiles(){
  const {products=[]}=useCatalog();
  return <section className="container-wide py-5 sm:py-12">
    <div className="mb-3 flex items-end justify-between sm:mb-4"><div><p className="eyebrow">Find your corner</p><h2 className="mt-1 text-lg font-extrabold tracking-tight sm:text-2xl">Shop by category</h2></div><Link to="/shop" className="text-[10px] font-bold text-[#75494a] sm:text-xs">View all →</Link></div>
    <div className="hide-scrollbar -mx-3 flex gap-4 overflow-x-auto px-3 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6">
      {categories.map(({name,detail,to,match,tone})=>{const product=products.find(p=>match(p)&&p.image);return <Link key={name} to={to} className="group w-[76px] shrink-0 text-center sm:w-auto">
        <div className="relative mx-auto aspect-square w-[70px] overflow-hidden rounded-full border border-white bg-[#eee7e0] shadow-[0_2px_12px_rgba(50,35,28,.07)] sm:w-full sm:rounded-[26px]" style={{backgroundColor:tone}}>{product?.image?<img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>:<div className="grid h-full place-items-center text-2xl text-[#9c8175]">{name==='Women'?'✳':name==='Men'?'◈':name==='Bags'?'▱':name==='Footwear'?'⌁':name==='Campus'?'▤':'✧'}</div>}<span className="absolute right-0.5 top-0.5 hidden h-6 w-6 place-items-center rounded-full bg-white/95 text-[#43332e] shadow-sm sm:grid"><ArrowUpRight size={13}/></span></div>
        <p className="mt-2 truncate text-[10px] font-bold text-[#292321] sm:text-sm">{name}</p><p className="hidden mt-0.5 text-[10px] text-[#8a7b72] sm:block">{detail}</p>
      </Link>})}
    </div>
  </section>;
}