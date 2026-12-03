import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import ProductCard from '../components/common/ProductCard';

export default function Wishlist() {
  const { wishlist } = useShop();
  const saved = products.filter((product) => product.image && product.productUrl && wishlist.includes(product.id));

  return (
    <section className="container-wide min-h-[55vh] py-8 sm:py-10">
      <p className="eyebrow text-[#315b4c]">Your saved products</p>
      <h1 className="mt-2 text-3xl font-bold">Wishlist</h1>
      <p className="mt-2 text-sm text-[#666]">Keep your favourite product listings together and revisit them later.</p>
      {saved.length ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{saved.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
      ) : (
        <div className="mt-7 rounded-xl border border-dashed border-[#d8dcd8] px-5 py-12 text-center">
          <Heart size={30} className="mx-auto text-[#315b4c]"/>
          <h2 className="mt-3 text-lg font-bold">You haven’t saved any products yet.</h2>
          <p className="mt-1 text-sm text-[#666]">Select the heart on any product card to add it here.</p>
          <Link to="/shop" className="btn-primary mt-5">Browse products</Link>
        </div>
      )}
    </section>
  );
}
