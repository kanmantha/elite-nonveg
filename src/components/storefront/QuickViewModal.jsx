import { Link } from 'react-router-dom';
import { GitCompareArrows, Heart, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';
import Rating from '../ui/Rating';

export default function QuickViewModal() {
  const { state, dispatch } = useStore();
  const { quickViewId, setQuickViewId, setCartOpen } = useUi();
  const notify = useToast();
  const product = state.products.find((p) => p.id === quickViewId);
  if (!product) return null;

  const wished = state.wishlist.includes(product.id);
  const compared = state.compare.includes(product.id);

  const addToCart = () => {
    if (product.stock <= 0) return notify('Out of stock');
    dispatch({ type: 'ADD_TO_CART', product, weight: product.weights[0]?.label || product.unit, cutting: product.cutting[0]?.name || '', quantity: 1 });
    setCartOpen(true);
    notify(`${product.name} added to cart`);
  };

  return (
    <div className="en-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setQuickViewId(null)}>
      <div className="en-quickview panel">
        <button className="icon-btn en-qv-close" onClick={() => setQuickViewId(null)} aria-label="Close"><X size={18} /></button>
        <div className="en-qv-grid">
          <img src={product.image} alt={product.name} className="en-qv-img" />
          <div className="en-qv-body">
            <div className="eyebrow">{product.category}</div>
            <h2>{product.name}</h2>
            <Rating value={product.rating} showValue count={product.reviews} />
            <div className="en-qv-price"><b>{money(product.price)}</b>{product.mrp > product.price && <s>{money(product.mrp)}</s>}</div>
            <p className="muted">{product.description}</p>
            <div className="en-qv-meta">
              <span><b>SKU:</b> {product.sku}</span>
              <span><b>Pack:</b> {product.unit}</span>
              <span><b>Stock:</b> {product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
            </div>
            <div className="en-qv-actions">
              <button className="btn" onClick={addToCart}><ShoppingBag size={16} /> Add to cart</button>
              <button className={`btn btn-outline${wished ? ' active' : ''}`} onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}><Heart size={16} /> Wishlist</button>
              <button className={`btn btn-outline${compared ? ' active' : ''}`} onClick={() => dispatch({ type: 'TOGGLE_COMPARE', id: product.id })}><GitCompareArrows size={16} /> Compare</button>
            </div>
            <Link to={`/product/${product.id}`} className="en-link" onClick={() => setQuickViewId(null)}>View full details →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
