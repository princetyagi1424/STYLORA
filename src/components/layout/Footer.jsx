import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-[#e8e8e8] bg-[#fafafa]">
      <div className="container-wide grid gap-7 py-8 sm:grid-cols-4">
        <div>
          <Link to="/" className="text-lg font-bold tracking-tight">STYLORA</Link>
          <p className="mt-2 max-w-xs text-xs leading-5 text-[#666]">Compare product listings from multiple marketplaces. Every displayed product photo comes from its original listing source; no AI-generated product images are used.</p>
        </div>
        <div>
          <p className="text-sm font-bold">Shop</p>
          <div className="mt-3 flex flex-col gap-2 text-xs text-[#555]">
            <Link to="/shop">All products</Link><Link to="/shop?audience=Men">Men</Link><Link to="/shop?audience=Women">Women</Link><Link to="/shop?category=Footwear">Footwear</Link><Link to="/shop?category=Home%20%26%20Kitchen">Home & Kitchen</Link><Link to="/deals">Under ₹500</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold">Your shopping</p>
          <div className="mt-3 flex flex-col gap-2 text-xs text-[#555]">
            <Link to="/cart">Cart</Link><Link to="/wishlist">Wishlist</Link><Link to="/compare">Compare products</Link><Link to="/stylist">Build an outfit</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold">Information</p>
          <div className="mt-3 flex flex-col gap-2 text-xs text-[#555]">
            <Link to="/about">About STYLORA</Link><Link to="/affiliate-disclosure">Affiliate disclosure</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#e8e8e8] py-3">
        <div className="container-wide flex flex-col gap-1 text-[10px] text-[#777] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} STYLORA</span>
          <span>Marketplace prices and availability can change. Checkout is completed on the original store.</span>
        </div>
      </div>
    </footer>
  );
}
