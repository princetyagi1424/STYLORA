import { Link } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
import { Grid2X2 } from 'lucide-react';
const categories=[
 {name:'Women',to:'/shop?audience=Women',match:p=>p.audience==='Women',symbol:'W'},
 {name:'Men',to:'/shop?audience=Men',match:p=>p.audience==='Men',symbol:'M'},
 {name:'Bags',to:'/shop?category=Bags',match:p=>p.category==='Bags',symbol:'B'},
 {name:'Footwear',to:'/shop?category=Footwear',match:p=>p.category==='Footwear',symbol:'F'},
 {name:'Campus',to:'/shop?category=Backpacks',match:p=>p.category==='Backpacks',symbol:'C'},
 {name:'Beauty',to:'/shop?category=Beauty',match:p=>p.category==='Beauty',symbol:'✦'}
];
export default function CategoryTiles(){
 const {products=[]}=useCatalog();
 return <section className="container-wide bg-white py-4 sm:py-7">
  <div className="mb-3 flex items-center justify-between"><h2 className="text-[15px] font-extrabold text-[#222] sm:text-xl">Shop by category</h2><Link to="/shop" className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9b3971] sm:text-xs">All categories <Grid2X2 size={13}/></Link></div>
  <div className="hide-scrollbar -mx-3 flex gap-4 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-6 sm:gap-5 sm:overflow-visible sm:px-0">
   {categories.map(({name,to,match,symbol})=>{const product=products.find(p=>match(p)&&p.image);return <Link key={name} to={to} className="group w-[72px] shrink-0 text-center sm:w-auto">
    <div className="mx-auto grid aspect-square w-[66px] place-items-center overflow-hidden rounded-full border border-[#ededed] bg-white sm:w-full sm:rounded-2xl">{product?.image?<img src={product.image} alt="" loading="lazy" className="h-full w-full object-contain p-1 transition duration-300 group-hover:scale-105"/>:<span className="text-lg font-extrabold text-[#9b3971]">{symbol}</span>}</div>
    <p className="mt-2 truncate text-[10px] font-semibold text-[#333] sm:text-xs">{name}</p>
   </Link>})}
  </div>
 </section>;
}