import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import CategoryTiles from '../components/home/CategoryTiles';
import BudgetCallout from '../components/home/BudgetCallout';
import StyleInspiration from '../components/home/StyleInspiration';
import OutfitCombos from '../components/home/OutfitCombos';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import { products } from '../data/products';
export default function Home(){return <><Hero/><CategoryTiles/><section className="container-wide pb-20 sm:pb-24"><SectionHeading eyebrow="Four marketplaces" title="Good pieces. Better possibilities." description="Curated listings from Amazon, Flipkart, Meesho and Myntra, with price notes shown clearly." action={<Link to="/shop" className="border-b border-[#9b8a70] pb-1 text-xs font-semibold">View all listings ↗</Link>}/><div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">{products.slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div></section><BudgetCallout/><OutfitCombos/><StyleInspiration/><section className="container-wide pb-20"><div className="bg-[#20211f] px-7 py-12 text-center text-[#f7f5f1] sm:px-12 sm:py-16"><p className="eyebrow text-[#c7a97d]">Your style journey starts here</p><h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl sm:text-5xl">Not more choices. Better choices.</h2><Link to="/stylist" className="mt-7 inline-flex h-12 items-center bg-[#d5c2a4] px-6 text-xs font-bold text-[#20211f]">Meet your stylist ↗</Link></div></section></>;}
