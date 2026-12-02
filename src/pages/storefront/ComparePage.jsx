import { Link } from 'react-router-dom';
import { GitCompareArrows, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';
import EmptyState from '../../components/ui/EmptyState';

export default function ComparePage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const { setCartOpen } = useUi();
  const products = state.compare.map((id) => state.products.find((product) => product.id === id)).filter(Boolean);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', product, weight: product.weights[0]?.label || product.unit, cutting: product.cutting[0]?.name || '', quantity: 1 });
    setCartOpen(true);
    notify(`${product.name} added to cart`);
  };

  return (
    <div className="container sf-page-pad">
      <div className="sf-page-heading">
        <div className="eyebrow">Compare products</div>
        <h1 className="section-title">Find the right cut for you</h1>
        <p className="muted">Compare price, weight, stock and highlights side by side.</p>
      </div>

      {products.length === 0 ? (
        <div className="panel"><EmptyState icon={GitCompareArrows} title="Compare list is empty" body="No products added in the compare list. Add products from the shop to compare them." action={<Link to="/shop" className="btn">Return to shop</Link>} /></div>
      ) : (
        <>
          <div className="row-between wrap" style={{ marginBottom: 16 }}>
            <span className="muted">{products.length} product{products.length > 1 ? 's' : ''} selected</span>
            <button className="btn btn-outline btn-sm" onClick={() => dispatch({ type: 'CLEAR_COMPARE' })}><Trash2 size={14} /> Clear all</button>
          </div>
          <div className="table-wrap panel">
            <table className="table">
              <thead>
                <tr>
                  <th>Feature</th>
                  {products.map((product) => <th key={product.id}>{product.name}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr><td><b>Image</b></td>{products.map((p) => <td key={p.id}><img src={p.image} alt={p.name} style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 10 }} /></td>)}</tr>
                <tr><td><b>Price</b></td>{products.map((p) => <td key={p.id}><b>{money(p.price)}</b> {p.mrp > p.price && <span className="subtle" style={{ textDecoration: 'line-through' }}>{money(p.mrp)}</span>}</td>)}</tr>
                <tr><td><b>Category</b></td>{products.map((p) => <td key={p.id}>{p.category}</td>)}</tr>
                <tr><td><b>Pack</b></td>{products.map((p) => <td key={p.id}>{p.unit}</td>)}</tr>
                <tr><td><b>Stock</b></td>{products.map((p) => <td key={p.id}><span className={`badge ${p.stock > 0 ? 'badge-green' : 'badge-red'}`}>{p.stock > 0 ? `${p.stock} available` : 'Out of stock'}</span></td>)}</tr>
                <tr><td><b>Rating</b></td>{products.map((p) => <td key={p.id}>★ {p.rating} ({p.reviews})</td>)}</tr>
                <tr><td><b>Highlights</b></td>{products.map((p) => <td key={p.id}>{p.highlights?.slice(0, 3).join(', ')}</td>)}</tr>
                <tr>
                  <td><b>Action</b></td>
                  {products.map((p) => (
                    <td key={p.id}>
                      <div className="ad-row-actions">
                        <button className="btn btn-sm" onClick={() => addToCart(p)}><ShoppingBag size={14} /> Add to cart</button>
                        <button className="btn btn-sm btn-outline" onClick={() => dispatch({ type: 'TOGGLE_COMPARE', id: p.id })}>Remove</button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
