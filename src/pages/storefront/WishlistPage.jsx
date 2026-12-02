import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';

export default function WishlistPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const { setCartOpen } = useUi();
  const products = state.products.filter((p) => state.wishlist.includes(p.id));

  const addToCart = (p) => {
    dispatch({ type: 'ADD_TO_CART', product: p, weight: p.weights[0]?.label || p.unit, cutting: p.cutting[0]?.name || '', quantity: 1 });
    setCartOpen(true);
    notify(`${p.name} added to cart`);
  };

  return (
    <div className="container sf-wishlist-page">
      <div className="sf-breadcrumbs"><Link to="/">Home</Link> / <span>Wishlist</span></div>
      <div className="sf-page-heading">
        <h1 className="section-title">Wishlist</h1>
        <p className="muted">Your favorite products saved for later.</p>
      </div>

      {products.length === 0 ? (
        <div className="en-cart-empty panel">
          <Heart size={54} />
          <h2>Your wishlist is currently empty.</h2>
          <p className="muted">Click the heart icon on products to save them here.</p>
          <Link to="/shop" className="btn">RETURN TO SHOP</Link>
        </div>
      ) : (
        <div className="panel table-wrap">
          <table className="table en-wishlist-table">
            <thead><tr><th></th><th>Product</th><th>Price</th><th>Stock Status</th><th></th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><button className="sf-remove" onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: p.id })} aria-label="Remove"><Trash2 size={16} /></button></td>
                  <td>
                    <div className="en-cart-product">
                      <img src={p.image} alt={p.name} />
                      <Link to={`/product/${p.id}`}><b>{p.name}</b></Link>
                    </div>
                  </td>
                  <td><b style={{ color: '#83b735' }}>{money(p.price)}</b> {p.mrp > p.price && <s className="subtle">{money(p.mrp)}</s>}</td>
                  <td>{p.stock > 0 ? <span className="badge badge-green">In stock</span> : <span className="badge badge-red">Out of stock</span>}</td>
                  <td><button className="btn btn-sm" onClick={() => addToCart(p)} disabled={p.stock <= 0}><ShoppingBag size={14} /> Add to cart</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
