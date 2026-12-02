import { Link } from 'react-router-dom';
import { Eye, GitCompareArrows, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';
import Rating from '../ui/Rating';

export default function ProductCard({ product }) {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const { setCartOpen, setQuickViewId } = useUi();
  const wished = state.wishlist.includes(product.id);
  const compared = state.compare.includes(product.id);
  const out = product.stock <= 0;
  const discount = product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const add = (e) => {
    e.preventDefault();
    if (out) return notify('This product is currently out of stock');
    dispatch({ type: 'ADD_TO_CART', product, weight: product.weights[0]?.label || product.unit, cutting: product.cutting[0]?.name || '', quantity: 1 });
    setCartOpen(true);
    notify(`${product.name} added to cart`);
  };

  return (
    <article className="en-product-card">
      <div className="en-product-media">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <div className="en-product-badges">
          {discount > 0 && <span className="en-badge en-badge-sale">-{discount}%</span>}
          {product.badge && <span className="en-badge">{product.badge}</span>}
          {out && <span className="en-badge en-badge-out">Out of stock</span>}
        </div>
        <div className="en-product-hover">
          <button title="Quick view" onClick={() => setQuickViewId(product.id)}><Eye size={16} /></button>
          <button title="Compare" className={compared ? 'active' : ''} onClick={() => dispatch({ type: 'TOGGLE_COMPARE', id: product.id })}><GitCompareArrows size={16} /></button>
          <button title="Wishlist" className={wished ? 'active' : ''} onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}><Heart size={16} fill={wished ? 'currentColor' : 'none'} /></button>
        </div>
      </div>
      <div className="en-product-body">
        <div className="en-product-cat">{product.category}</div>
        <Link to={`/product/${product.id}`} className="en-product-name">{product.name}</Link>
        <Rating value={product.rating} showValue count={product.reviews} />
        <div className="en-product-price">
          <b>{money(product.price)}</b>
          {product.mrp > product.price && <s>{money(product.mrp)}</s>}
        </div>
        <button className="btn btn-block en-product-add" onClick={add} disabled={out}>
          <ShoppingBag size={15} /> {out ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
