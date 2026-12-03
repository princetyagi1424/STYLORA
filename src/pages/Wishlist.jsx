import {Heart} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useShop} from '../context/ShopContext';
import {products} from '../data/products';
import ProductCard from '../components/common/ProductCard';
export default function Wishlist(){const {wishlist}=useShop(),saved=products.filter(p=>wishlist.includes(p.id));return <section className="container-wide min-h-[55vh] py-12 sm:py-16"><p className="eyebrow text-[#9a805e]">Your personal collection</p><h1 className="mt-2 font-display text-4xl">The saved edit.</h1>{saved.length?<div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{saved.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="mt-10 border bg-[#fffefa] p-12 text-center"><Heart className="mx-auto"/><h2 className="mt-4 font-display text-2xl">Nothing saved just yet.</h2><p className="mt-2 text-sm text-[#77766f]">Tap the heart on a listing to save it here.</p><Link to="/shop" className="btn-primary mt-6 inline-block px-5 py-3 text-xs">Explore the shop</Link></div>}</section>;}
