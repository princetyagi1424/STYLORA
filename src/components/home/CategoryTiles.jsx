import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { useCatalog } from '../../context/CatalogContext';

const categories=[
  {name:'Women',detail:'Everyday fashion',to:'/shop?audience=Women',match:p=>p.audience==='Women'},
  {name:'Men',detail:'Casual essentials',to:'/shop?audience=Men',match:p=>p.audience==='Men'},
  {name:'Bags',detail:'Carry your day',to:'/shop?category=Bags',match:p=>p.category==='Bags'},
  {name:'Footwear',detail:'Step out easy',to:'/shop?category=Footwear',match:p=>p.category==='Footwear'},
  {name:'Backpacks',detail:'Campus & commute',to:'/shop?category=Backpacks',match:p=>p.category==='Backpacks'},
  {name:'Home & Kitchen',detail:'Useful little things',to:'/shop?category=Home%20%26%20Kitchen',match:p=>p.category==='Home & Kitchen'}
];
export default function CategoryTiles(){
  const {products=[]}=useCatalog();
  return <section className="container-wide py-9 sm:py-12">
    <SectionHeading eyebrow="Explore the edit" title="Shop your way" description="Start with what you need. Find the right thing without endless scrolling."/>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map(({name,detail,to,match})=>{
        const product=products.find(p=>match(p)&&p.image);
        return <Link key={name} to={to} className="category-tile group relative isolate flex min-h-[168px] flex-col justify-end overflow-hidden rounded-2xl bg-[#e9eee9] p-3 text-white shadow-sm sm:min-h-[205px] sm:p-4">
          {product?.image&&<img src={product.image} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={e=>{e.currentTarget.style.display='none'}}/>}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14241b]/85 via-[#14241b]/12 to-transparent"/>
          <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#244b3b] transition group-hover:rotate-45"><ArrowUpRight size={16}/></span>
          <strong className="text-sm font-extrabold sm:text-base">{name}</strong><span className="mt-0.5 text-[10px] text-white/80">{detail}</span>
        </Link>
      })}
    </div>
  </section>;
}
