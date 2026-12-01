import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import EmptyState from '../../components/ui/EmptyState';
import { useStore } from '../../app/StoreContext';

export default function WishlistPage() {
  const { state } = useStore();
  const products = state.products.filter((product) => state.wishlist.includes(product.id));

  return (
    <div className="container sf-wishlist-page">
      <div className="sf-page-heading">
        <div className="eyebrow">Saved for later</div>
        <h1 className="section-title">Your wishlist</h1>
        <p className="muted">Your favourite cuts, pickles and seafood in one place.</p>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the heart on any product to keep it here."
          action={<Link to="/shop" className="btn">Explore products</Link>}
        />
      ) : (
        <div className="sf-product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      )}
    </div>
  );
}
