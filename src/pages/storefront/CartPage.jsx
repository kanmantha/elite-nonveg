import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { DELIVERY_ZONES } from '../../data/categories';
import { money } from '../../utils/format';
import { cartTotals, couponLabel, hydrateCart } from '../../utils/pricing';

export default function CartPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [code, setCode] = useState('');
  const [pincode, setPincode] = useState(state.addresses[0]?.pincode || '');

  const lines = hydrateCart(state.cart, state.products);
  const activeCoupon = state.coupons.find((c) => c.code.toLowerCase() === state.couponCode.toLowerCase() && c.status === 'Active');
  const zone = DELIVERY_ZONES.find((z) => z.pincode === pincode);
  const totals = cartTotals(lines, activeCoupon, zone?.fee ?? 39);

  const applyCoupon = (e) => {
    e.preventDefault();
    const coupon = state.coupons.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
    if (!coupon) return notify('Coupon code not found');
    if (coupon.status !== 'Active') return notify('Coupon is not active');
    if (totals.subtotal < coupon.minimum) return notify(`Minimum order ${money(coupon.minimum)} required`);
    dispatch({ type: 'SET_COUPON', code: coupon.code });
    notify(`${coupon.code} applied`);
  };

  if (lines.length === 0) {
    return (
      <div className="container sf-cart-page">
        <div className="en-cart-empty panel">
          <ShoppingBag size={54} />
          <h1>Your cart is currently empty.</h1>
          <p className="muted">Before proceed to checkout you must add some products to your shopping cart.<br />You will find a lot of interesting products on our &quot;Shop&quot; page.</p>
          <Link to="/shop" className="btn">RETURN TO SHOP</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container sf-cart-page">
      <div className="sf-breadcrumbs"><Link to="/">Home</Link> / <span>Cart</span></div>
      <h1 className="section-title" style={{ marginBottom: 24 }}>Shopping Cart</h1>

      <div className="sf-cart-layout">
        <div className="panel sf-cart-lines-panel">
          <div className="en-cart-table-head hide-mobile">
            <span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span><span></span>
          </div>
          {lines.map((line) => (
            <div className="sf-cart-line en-cart-row" key={line.key}>
              <div className="en-cart-product">
                <img src={line.product.image} alt={line.product.name} />
                <div>
                  <Link to={`/product/${line.product.id}`}><b>{line.product.name}</b></Link>
                  <div className="subtle">{line.weight}{line.cutting ? ` · ${line.cutting}` : ''}</div>
                </div>
              </div>
              <div className="en-cart-price">{money(line.unitTotal)}</div>
              <div className="sf-qty">
                <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity - 1 })} aria-label="Decrease"><Minus size={13} /></button>
                <b>{line.quantity}</b>
                <button onClick={() => dispatch({ type: 'UPDATE_CART', key: line.key, quantity: line.quantity + 1 })} aria-label="Increase"><Plus size={13} /></button>
              </div>
              <b className="sf-cart-line-price">{money(line.lineTotal)}</b>
              <button className="sf-remove" onClick={() => dispatch({ type: 'REMOVE_CART', key: line.key })} aria-label="Remove"><Trash2 size={16} /></button>
            </div>
          ))}
          <div className="en-cart-actions">
            <form className="sf-coupon-form" onSubmit={applyCoupon} style={{ margin: 0, maxWidth: 360 }}>
              <Tag size={16} />
              <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Coupon code" />
              <button type="submit">Apply coupon</button>
            </form>
            {activeCoupon && <div className="sf-coupon-active" style={{ margin: 0 }}>{activeCoupon.code} applied · {couponLabel(activeCoupon)} <button className="sf-link-button" onClick={() => dispatch({ type: 'SET_COUPON', code: '' })}><X size={14} /></button></div>}
          </div>
        </div>

        <aside className="sf-summary panel">
          <h3 className="panel-title">Cart totals</h3>
          <div className="sf-price-row"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
          {totals.discount > 0 && <div className="sf-price-row discount"><span>Discount</span><b>- {money(totals.discount)}</b></div>}
          <div className="sf-price-row"><span>Shipping</span><b>{totals.delivery === 0 ? 'FREE' : money(totals.delivery)}</b></div>
          <div className="sf-inline-note" style={{ margin: '12px 0' }}>
            <div style={{ width: '100%' }}>
              <div style={{ fontSize: 13, marginBottom: 6 }}>Check delivery pincode</div>
              <input className="input" value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter pincode" />
              <div className="subtle" style={{ marginTop: 6 }}>{zone ? `Delivering to ${zone.area}` : pincode.length === 6 ? 'Not serviceable (demo zones apply)' : 'Enter 6-digit pincode'}</div>
            </div>
          </div>
          <div className="sf-price-row total"><span>Total</span><b>{money(totals.total)}</b></div>
          <button className="btn btn-lg btn-block" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          <Link to="/shop" className="sf-link-button" style={{ justifyContent: 'center', width: '100%', marginTop: 12 }}>Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
