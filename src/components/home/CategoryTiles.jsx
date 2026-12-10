import { Link } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
const categories=[
 {name:'Categories',to:'/shop',match:()=>false,icon:'▦'},
 {name:'Women',to:'/shop?audience=Women',match:p=>p.audience==='Women',icon:'♧'},
 {name:'Men',to:'/shop?audience=Men',match:p=>p.audience==='Men',icon:'◈'},
 {name:'Kids & toys',to:'/shop?category=Kids',match:p=>p.category==='Kids',icon:'♧'},
 {name:'Bags',to:'/shop?category=Bags',match:p=>p.category==='Bags',icon:'▱'},
 {name:'Footwear',to:'/shop?category=Footwear',match:p=>p.category==='Footwear',icon:'⌁'},
 {name:'Accessories',to:'/shop?category=Accessories',match:p=>p.category==='Accessories',icon:'✧'}
];
export default function CategoryTiles(){
 const {products=[]}=useCatalog();
 return <section className="container-wide pt-4 sm:pt-6">
  <div className="mb-3 flex items-center justify-between"><h2 className="text-[14px] font-bold text-[#222] sm:text-lg">Categories</h2><Link to="/shop" className="text-[10px] font-semibold text-[#2874c8] sm:text-xs">View all →</Link></div>
  <div className="hide-scrollbar -mx-3 flex gap-4 overflow-x-auto px-3 pb-2 sm:mx-0 sm:grid sm:grid-cols-7 sm:gap-3 sm:overflow-visible sm:px-0">
   {categories.map(({name,to,match,icon})=>{const p=products.find(item=>match(item)&&item.image);return <Link key={name} to={to} className="w-[68px] shrink-0 text-center sm:w-auto">
    <div className="mx-auto grid h-[62px] w-[62px] place-items-center overflow-hidden rounded-full border border-[#ededed] bg-white text-[25px] text-[#666] sm:h-[76px] sm:w-[76px]">{p?.image?<img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover"/>:icon}</div>
    <p className="mt-2 truncate text-[9px] font-semibold text-[#333] sm:text-xs">{name}</p>
   </Link>})}
  </div>
 </section>;
}