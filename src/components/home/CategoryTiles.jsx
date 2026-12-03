import { Link } from 'react-router-dom';
import { Shirt, BriefcaseBusiness, ShoppingBag, Footprints, Backpack, House } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const categories = [
  { name: 'Women', detail: 'T-shirts, tops, jeans', to: '/shop?audience=Women', Icon: Shirt },
  { name: 'Men', detail: 'T-shirts, shirts, jeans', to: '/shop?audience=Men', Icon: Shirt },
  { name: 'Bags', detail: 'Sling bags and backpacks', to: '/shop?category=Bags', Icon: BriefcaseBusiness },
  { name: 'Footwear', detail: 'Shoes, slippers and sandals', to: '/shop?category=Footwear', Icon: Footprints },
  { name: 'Backpacks', detail: 'College and laptop bags', to: '/shop?category=Backpacks', Icon: Backpack },
  { name: 'Home & Kitchen', detail: 'Storage and organisers', to: '/shop?category=Home%20%26%20Kitchen', Icon: House },
];

export default function CategoryTiles() {
  return (
    <section className="container-wide py-9 sm:py-12">
      <SectionHeading eyebrow="Start here" title="What are you looking for?" description="Choose a category to see matching products."/>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map(({ name, detail, to, Icon }) => (
          <Link key={name} to={to} className="flex min-h-[112px] items-center gap-3 rounded-lg border border-[#e7e7e7] bg-white p-3 hover:border-[#315b4c] hover:bg-[#fbfdfb]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#edf4f0] text-[#315b4c]"><Icon size={20}/></span>
            <span><strong className="block text-sm">{name}</strong><small className="mt-1 block text-[10px] leading-4 text-[#777]">{detail}</small></span>
          </Link>
        ))}
      </div>
      <Link to="/shop" className="mt-4 inline-block text-xs font-bold text-[#315b4c]">Browse all products →</Link>
    </section>
  );
}
