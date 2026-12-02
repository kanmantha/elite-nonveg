import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, LockKeyhole } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { Field, InputField } from '../../components/ui/Fields';
import { DELIVERY_SLOTS, DELIVERY_ZONES } from '../../data/categories';
import { money, orderNumber, todayLabel } from '../../utils/format';
import { cartTotals, couponLabel, describeCartLines, hydrateCart } from '../../utils/pricing';

const PAYMENTS = ['UPI / QR', 'Credit / Debit Card', 'Cash on delivery', 'Wallet'];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [billing, setBilling] = useState({
    firstName: state.user.name?.split(' ')[0] || '',
    lastName: state.user.name?.split(' ').slice(1).join(' ') || '',
    company: '', country: 'India', address1: state.addresses[0]?.line || '', address2: '',
    city: state.addresses[0]?.city || 'Hyderabad', stateName: 'Telangana',
    pincode: state.addresses[0]?.pincode || '', phone: state.user.phone || '', email: state.user.email || '',
  });
  const [slot, setSlot] = useState(DELIVERY_SLOTS[0].id);
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [note, setNote] = useState('');
  const [agree, setAgree] = useState(true);

  const lines = hydrateCart(state.cart, state.products);
  const coupon = state.coupons.find((c) => c.code.toLowerCase() === state.couponCode.toLowerCase() && c.status === 'Active');
  const zone = DELIVERY_ZONES.find((z) => z.pincode === billing.pincode);
  const totals = cartTotals(lines, coupon, zone?.fee ?? 49);
  const needsPrebook = lines.some((l) => l.product.prebook);
  const selectedSlot = DELIVERY_SLOTS.find((s) => s.id === slot);

  const set = (k, v) => setBilling((b) => ({ ...b, [k]: v }));

  const placeOrder = (e) => {
    e.preventDefault();
    if (lines.length === 0) return notify('Your cart is empty');
    if (!billing.firstName || !billing.address1 || !/^\d{6}$/.test(billing.pincode) || !billing.phone) return notify('Please fill required billing details');
    if (!zone) return notify('This pincode is not serviceable');
    if (needsPrebook && selectedSlot?.type === 'same-day') return notify('Fish/seafood needs a next-day pre-book slot');
    if (!agree) return notify('Please accept terms and conditions');

    const id = orderNumber();
    dispatch({
      type: 'PLACE_ORDER', lines: state.cart,
      order: {
        id, customer: `${billing.firstName} ${billing.lastName}`.trim(), phone: billing.phone,
        address: `${billing.address1}, ${billing.city}, ${billing.stateName} - ${billing.pincode}`,
        items: describeCartLines(lines), total: totals.total, payment, status: 'New',
        slot: selectedSlot.label, channel: 'Website', rider: '', note, placedAt: new Date().toISOString(),
        timeline: [
          { label: 'Order confirmed', time: 'Just now', done: true },
          { label: 'Packing your order', time: 'Next 30 mins', done: false },
          { label: 'Out for delivery', time: selectedSlot.label, done: false },
          { label: 'Delivered', time: 'Slot window', done: false },
        ],
      },
    });
    notify(`Order ${id} placed successfully`);
    navigate(`/orders/${id}`);
  };

  if (lines.length === 0) {
    return <div className="container sf-not-found"><h1>Your cart is empty</h1><Link to="/shop" className="btn">Return to shop</Link></div>;
  }

  return (
    <div className="container sf-checkout-page">
      <div className="sf-breadcrumbs"><Link to="/">Home</Link> / <span>Checkout</span></div>
      <h1 className="section-title" style={{ marginBottom: 24 }}>Checkout</h1>

      <form className="sf-checkout-layout" onSubmit={placeOrder}>
        <div>
          <section className="panel sf-checkout-section">
            <h3 className="panel-title">Billing details</h3>
            <div className="grid2">
              <InputField label="First name *" required value={billing.firstName} onChange={(e) => set('firstName', e.target.value)} />
              <InputField label="Last name *" value={billing.lastName} onChange={(e) => set('lastName', e.target.value)} />
              <InputField label="Company name (optional)" className="span-2" value={billing.company} onChange={(e) => set('company', e.target.value)} />
              <InputField label="Country / Region *" value={billing.country} onChange={(e) => set('country', e.target.value)} />
              <InputField label="State *" value={billing.stateName} onChange={(e) => set('stateName', e.target.value)} />
              <InputField label="Street address *" className="span-2" required value={billing.address1} onChange={(e) => set('address1', e.target.value)} placeholder="House number and street name" />
              <InputField label="Apartment, suite, etc. (optional)" className="span-2" value={billing.address2} onChange={(e) => set('address2', e.target.value)} />
              <InputField label="Town / City *" required value={billing.city} onChange={(e) => set('city', e.target.value)} />
              <InputField label="PIN Code *" required maxLength={6} value={billing.pincode} onChange={(e) => set('pincode', e.target.value.replace(/\D/g, ''))} />
              <InputField label="Phone *" required value={billing.phone} onChange={(e) => set('phone', e.target.value)} />
              <InputField label="Email address *" type="email" required value={billing.email} onChange={(e) => set('email', e.target.value)} />
            </div>
            {billing.pincode.length === 6 && !zone && <div className="sf-inline-warning">This pincode is not serviceable in demo zones.</div>}
          </section>

          <section className="panel sf-checkout-section">
            <h3 className="panel-title">Delivery slot</h3>
            {needsPrebook && <div className="sf-inline-note">Fish/seafood in cart: please select a next-day pre-book slot.</div>}
            <div className="sf-slot-grid">
              {DELIVERY_SLOTS.map((s) => (
                <button key={s.id} type="button" className={`sf-slot ${slot === s.id ? 'active' : ''}`} onClick={() => setSlot(s.id)}>
                  <b>{s.label}</b><small>{s.type === 'same-day' ? 'Same day' : 'Next day'}</small>
                </button>
              ))}
            </div>
            <Field label="Order notes (optional)">
              <textarea className="textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Notes about your order, e.g. special notes for delivery." />
            </Field>
          </section>
        </div>

        <aside className="sf-summary panel sf-checkout-summary">
          <h3 className="panel-title">Your order</h3>
          <div className="en-order-review">
            <div className="sf-price-row" style={{ fontWeight: 700 }}><span>Product</span><span>Subtotal</span></div>
            {lines.map((line) => (
              <div key={line.key} className="sf-price-row"><span>{line.product.name} × {line.quantity}<div className="subtle">{line.weight}{line.cutting ? `, ${line.cutting}` : ''}</div></span><b>{money(line.lineTotal)}</b></div>
            ))}
            <div className="sf-price-row"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
            {totals.discount > 0 && <div className="sf-price-row discount"><span>Coupon {coupon?.code}</span><b>- {money(totals.discount)}</b></div>}
            <div className="sf-price-row"><span>Shipping</span><b>{totals.delivery === 0 ? 'Free shipping' : money(totals.delivery)}</b></div>
            <div className="sf-price-row total"><span>Total</span><b>{money(totals.total)}</b></div>
          </div>

          <div className="en-payment-list">
            {PAYMENTS.map((p) => (
              <label key={p} className={`en-payment-item ${payment === p ? 'active' : ''}`}>
                <input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} />
                <span>{p}</span>
              </label>
            ))}
          </div>

          <label className="checkline" style={{ fontSize: 13, margin: '16px 0', alignItems: 'flex-start' }}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3 }} />
            <span>I have read and agree to the website terms and conditions *</span>
          </label>

          <button className="btn btn-lg btn-block" type="submit"><CheckCircle2 size={17} /> Place order</button>
          <div className="sf-secure-note"><LockKeyhole size={13} /> Secure demo checkout · {todayLabel()}</div>
        </aside>
      </form>
    </div>
  );
}
