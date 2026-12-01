import { Link } from 'react-router-dom';
import { Heart, Plus, Snowflake, Sparkles } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Rating from '../ui/Rating';
import { money } from '../../utils/format';

export default function ProductCard({ product }) {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const wished = state.wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  const quickAdd = () => {
    if (outOfStock) return notify('This product is currently out of stock');
    dispatch({
      type: 'ADD_TO_CART',
      product,
      weight: product.weights[0].label,
      cutting: product.cutting[0]?.name || '',
      quantity: 1,
    });
    notify(`${product.name} added to cart`);
  };

  return (
    <article className="sf-product-card">
      <div className="sf-product-media">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <div className="sf-product-flags">
          {product.badge && <span className="badge badge-red">{product.badge}</span>}
          {product.prebook && <span className="badge badge-amber"><Snowflake size={11} /> Pre-book</span>}
        </div>
        <button
          className={`sf-wish-btn${wished ? ' active' : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="sf-product-body">
        <div className="subtle">{product.category} · {product.subcategory}</div>
        <Link to={`/product/${product.id}`} className="sf-product-name">{product.name}</Link>
        <Rating value={product.rating} showValue count={product.reviews} />
        <p className="sf-product-desc">{product.description}</p>
        <div className="row-between" style={{ marginTop: 14 }}>
          <div className="sf-price">
            <b>{money(product.price)}</b>
            <s>{money(product.mrp)}</s>
          </div>
          <span className="subtle">/ {product.unit}</span>
        </div>
        <div className="sf-product-actions">
          <button className="btn btn-sm" onClick={quickAdd} disabled={outOfStock}>
            {outOfStock ? 'Out of stock' : <><Plus size={15} /> Add</>}
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline">
            <Sparkles size={14} /> Details
          </Link>
        </div>
      </div>
    </article>
  );
}
