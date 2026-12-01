import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useUi } from '../../app/UiContext';
import { cartTotals, hydrateCart } from '../../utils/pricing';
import { money } from '../../utils/format';

export default function CartDrawer() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const { cartOpen, setCartOpen } = useUi();
  const lines = hydrateCart(state.cart, state.products);
  const coupon = state.coupons.find((item) => item.code.toLowerCase() === state.couponCode.toLowerCase() && item.status === 'Active');
  const { subtotal, discount, delivery, total } = cartTotals(lines, coupon);

  if (!cartOpen) return null;

  return (
    <div className="sf-drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}>
      <aside className="sf-drawer" aria-label="Shopping cart">
        <div className="sf-drawer-head">
          <div>
            <div className="eyebrow">Your basket</div>
            <h3 className="panel-title">{lines.length} item{lines.length === 1 ? '' : 's'}</h3>
          </div>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={18} /></button>
        </div>

        {lines.length === 0 ? (
          <div className="sf-drawer-empty">
            <ShoppingBag size={34} />
            <b>Your basket is empty</b>
            <p className="muted">Fresh cuts, seafood and pickles are waiting for you.</p>
            <Link to="/shop" className="btn" onClick={() => setCartOpen(false)}>Explore the shop</Link>
          </div>
        ) : (
          <>
            <div className="sf-drawer-lines">
              {lines.map((line) => (
                <div className="sf-drawer-line" key={line.key}>
                  <img src={line.product.image} alt={line.product.name} />
                  <div className="sf-drawer-line-main">
                    <div className="row-between">
                      <b>{line.product.name}</b>
                      <button
                        className="sf-remove"
                        onClick={() => dispatch({ type: 'REMOVE_CART', key: line.key })}
                        aria-label={`Remove ${line.product.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="subtle">{line.weight}{line.cutting ? ` · ${line.cutting}` : ''}</div>
                    <div className="row-between" style={{ marginTop: 10 }}>
                      <div className="sf-qty">
                        <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity - 1 })} aria-label="Decrease quantity"><Minus size={13} /></button>
                        <b>{line.quantity}</b>
                        <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity + 1 })} aria-label="Increase quantity"><Plus size={13} /></button>
                      </div>
                      <b>{money(line.lineTotal)}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sf-drawer-foot">
              <div className="sf-price-row"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              {discount > 0 && <div className="sf-price-row discount"><span>Coupon discount</span><b>− {money(discount)}</b></div>}
              <div className="sf-price-row"><span>Delivery</span><b>{delivery === 0 ? 'FREE' : money(delivery)}</b></div>
              <div className="sf-price-row total"><span>Total</span><b>{money(total)}</b></div>
              <button
                className="btn btn-lg btn-block"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/checkout');
                }}
              >
                Continue to checkout <ArrowRight size={17} />
              </button>
              <button className="sf-link-button" onClick={() => { setCartOpen(false); navigate('/cart'); }}>
                View full cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
