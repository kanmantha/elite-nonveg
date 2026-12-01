import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import EmptyState from '../../components/ui/EmptyState';
import { DELIVERY_ZONES } from '../../data/categories';
import { money } from '../../utils/format';
import { cartTotals, couponLabel, hydrateCart } from '../../utils/pricing';

export default function CartPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [code, setCode] = useState('');

  const lines = hydrateCart(state.cart, state.products);
  const activeCoupon = state.coupons.find(
    (item) => item.code.toLowerCase() === state.couponCode.toLowerCase() && item.status === 'Active',
  );
  const zone = DELIVERY_ZONES.find((item) => item.pincode === state.addresses[0]?.pincode);
  const totals = cartTotals(lines, activeCoupon, zone?.fee ?? 39);

  const applyCoupon = (event) => {
    event.preventDefault();
    const coupon = state.coupons.find((item) => item.code.toLowerCase() === code.trim().toLowerCase());
    if (!coupon) return notify('That coupon code was not found');
    if (coupon.status !== 'Active') return notify('This coupon is currently not active');
    if (totals.subtotal < coupon.minimum) return notify(`Add ${money(coupon.minimum - totals.subtotal)} more to use ${coupon.code}`);
    dispatch({ type: 'SET_COUPON', code: coupon.code });
    notify(`${coupon.code} applied — ${couponLabel(coupon)}`);
  };

  return (
    <div className="container sf-cart-page">
      <div className="sf-page-heading">
        <div className="eyebrow">Your basket</div>
        <h1 className="section-title">Almost there</h1>
      </div>

      {lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Add fresh cuts, seafood or pickles to get started."
          action={<Link to="/shop" className="btn">Browse products</Link>}
        />
      ) : (
        <div className="sf-cart-layout">
          <div className="sf-cart-lines-panel panel">
            {lines.map((line) => (
              <div className="sf-cart-line" key={line.key}>
                <img src={line.product.image} alt={line.product.name} />
                <div className="sf-cart-line-main">
                  <Link to={`/product/${line.product.id}`}><b>{line.product.name}</b></Link>
                  <div className="subtle">{line.weight}{line.cutting ? ` · ${line.cutting}` : ''}</div>
                  <span className="badge badge-green"><span className="dot" /> {line.product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
                </div>
                <div className="sf-qty">
                  <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity - 1 })} aria-label="Decrease"><Minus size={13} /></button>
                  <b>{line.quantity}</b>
                  <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity + 1 })} aria-label="Increase"><Plus size={13} /></button>
                </div>
                <b className="sf-cart-line-price">{money(line.lineTotal)}</b>
                <button className="sf-remove" onClick={() => dispatch({ type: 'REMOVE_CART', key: line.key })} aria-label="Remove item"><Trash2 size={16} /></button>
              </div>
            ))}
            <Link to="/shop" className="sf-link-button" style={{ marginTop: 16 }}>+ Add more items</Link>
          </div>

          <aside className="sf-summary panel">
            <h3 className="panel-title">Order summary</h3>
            <form className="sf-coupon-form" onSubmit={applyCoupon}>
              <Tag size={16} />
              <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="Coupon code" />
              <button type="submit">Apply</button>
            </form>
            {activeCoupon && <div className="sf-coupon-active">✓ {activeCoupon.code} applied · {couponLabel(activeCoupon)}</div>}
            <div className="sf-price-row"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
            {totals.discount > 0 && <div className="sf-price-row discount"><span>Discount</span><b>− {money(totals.discount)}</b></div>}
            <div className="sf-price-row"><span>Delivery</span><b>{totals.delivery === 0 ? 'FREE' : money(totals.delivery)}</b></div>
            <div className="sf-price-row total"><span>To pay</span><b>{money(totals.total)}</b></div>
            {totals.subtotal < 999 && <div className="sf-free-delivery-hint">Add {money(999 - totals.subtotal)} more for free delivery</div>}
            <button className="btn btn-lg btn-block" onClick={() => navigate('/checkout')}>
              Proceed to checkout <ArrowRight size={17} />
            </button>
            <div className="sf-secure-note">🔒 Secure checkout · Razorpay-ready integration</div>
          </aside>
        </div>
      )}
    </div>
  );
}
