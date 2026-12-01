import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  MapPin,
  Plus,
  Smartphone,
  Snowflake,
  Wallet,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import EmptyState from '../../components/ui/EmptyState';
import { Field, InputField } from '../../components/ui/Fields';
import { DELIVERY_SLOTS, DELIVERY_ZONES } from '../../data/categories';
import { money, orderNumber, todayLabel } from '../../utils/format';
import { cartTotals, couponLabel, describeCartLines, hydrateCart } from '../../utils/pricing';

const PAYMENTS = [
  { id: 'upi', label: 'UPI', icon: Smartphone, note: 'GPay, PhonePe, Paytm' },
  { id: 'card', label: 'Card', icon: CreditCard, note: 'Visa, Mastercard, RuPay' },
  { id: 'cod', label: 'Cash on delivery', icon: Banknote, note: 'Pay at your door' },
  { id: 'wallet', label: 'Elite wallet', icon: Wallet, note: 'Use rewards & credits' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [addressId, setAddressId] = useState(state.addresses[0]?.id || '');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [slot, setSlot] = useState(DELIVERY_SLOTS[0].id);
  const [payment, setPayment] = useState('upi');
  const [note, setNote] = useState('');
  const [newAddress, setNewAddress] = useState({ label: 'Home', name: '', line: '', city: 'Hyderabad', pincode: '', phone: '' });

  const lines = hydrateCart(state.cart, state.products);
  const address = state.addresses.find((item) => item.id === addressId) || state.addresses[0];
  const zone = DELIVERY_ZONES.find((item) => item.pincode === address?.pincode);
  const coupon = state.coupons.find(
    (item) => item.code.toLowerCase() === state.couponCode.toLowerCase() && item.status === 'Active',
  );
  const totals = cartTotals(lines, coupon, zone?.fee ?? 49);
  const needsPrebook = lines.some((line) => line.product.prebook);
  const selectedSlot = DELIVERY_SLOTS.find((item) => item.id === slot);
  const slotMismatch = needsPrebook && selectedSlot?.type === 'same-day';

  const saveAddress = (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(newAddress.pincode)) return notify('Enter a valid 6-digit pincode');
    const record = { ...newAddress, id: `addr-${Date.now()}`, isDefault: state.addresses.length === 0 };
    dispatch({ type: 'ADD_ADDRESS', address: record });
    setAddressId(record.id);
    setShowAddressForm(false);
    notify('Address saved');
  };

  const placeOrder = () => {
    if (lines.length === 0) return notify('Your cart is empty');
    if (!address) return notify('Add a delivery address first');
    if (!zone) return notify('This pincode is not serviceable yet');
    if (totals.subtotal < zone.minimum) return notify(`Minimum order for ${zone.area} is ${money(zone.minimum)}`);
    if (slotMismatch) return notify('Fish and seafood need a next-day pre-book slot');

    const id = orderNumber();
    dispatch({
      type: 'PLACE_ORDER',
      lines: state.cart,
      order: {
        id,
        customer: address.name,
        phone: address.phone,
        address: `${address.line}, ${address.city} - ${address.pincode}`,
        items: describeCartLines(lines),
        total: totals.total,
        payment: PAYMENTS.find((item) => item.id === payment)?.label,
        status: 'New',
        slot: selectedSlot.label,
        channel: 'Website',
        rider: '',
        note,
        placedAt: new Date().toISOString(),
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
    return (
      <div className="container sf-not-found">
        <EmptyState title="Nothing to check out" description="Your basket is empty." action={<Link to="/shop" className="btn">Shop now</Link>} />
      </div>
    );
  }

  return (
    <div className="container sf-checkout-page">
      <div className="sf-page-heading">
        <div className="eyebrow">Secure one-page checkout</div>
        <h1 className="section-title">Confirm your order</h1>
        <p className="muted">Address, delivery slot and payment in one place.</p>
      </div>

      <div className="sf-checkout-layout">
        <div className="sf-checkout-main">
          <section className="panel sf-checkout-section">
            <div className="row-between">
              <h3 className="panel-title"><MapPin size={17} /> Delivery address</h3>
              <button className="sf-link-button" onClick={() => setShowAddressForm(!showAddressForm)}><Plus size={14} /> Add new</button>
            </div>
            <div className="sf-address-list">
              {state.addresses.map((item) => (
                <button
                  key={item.id}
                  className={`sf-address-card${addressId === item.id ? ' active' : ''}`}
                  onClick={() => setAddressId(item.id)}
                >
                  <span className="sf-radio-dot" />
                  <div>
                    <b>{item.label} · {item.name}</b>
                    <p>{item.line}, {item.city} - {item.pincode}</p>
                    <small className="subtle">{item.phone}</small>
                  </div>
                </button>
              ))}
            </div>
            {address && !zone && <div className="sf-inline-warning">This pincode is not currently serviceable.</div>}
            {showAddressForm && (
              <form className="sf-address-form" onSubmit={saveAddress}>
                <InputField label="Label" value={newAddress.label} onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })} />
                <InputField label="Full name" required value={newAddress.name} onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} />
                <InputField label="Flat, building, street" required value={newAddress.line} onChange={(e) => setNewAddress({ ...newAddress, line: e.target.value })} />
                <InputField label="Pincode" required maxLength={6} value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value.replace(/\D/g, '') })} />
                <InputField label="Mobile number" required value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} />
                <div className="sf-address-form-actions"><button className="btn btn-sm" type="submit">Save address</button></div>
              </form>
            )}
          </section>

          <section className="panel sf-checkout-section">
            <h3 className="panel-title">Delivery slot</h3>
            {needsPrebook && (
              <div className="sf-inline-note"><Snowflake size={15} /> Your basket has fish/seafood — choose a next-day pre-book slot.</div>
            )}
            <div className="sf-slot-grid">
              {DELIVERY_SLOTS.map((item) => (
                <button
                  key={item.id}
                  className={`sf-slot${slot === item.id ? ' active' : ''}`}
                  onClick={() => setSlot(item.id)}
                >
                  <b>{item.label}</b>
                  <small>{item.type === 'same-day' ? 'Same-day delivery' : 'Next-day delivery'}</small>
                </button>
              ))}
            </div>
            <Field label="Delivery note (optional)">
              <input className="input" value={note} onChange={(event) => setNote(event.target.value)} placeholder="e.g. medium biryani pieces, ring the bell" />
            </Field>
          </section>

          <section className="panel sf-checkout-section">
            <h3 className="panel-title">Payment method</h3>
            <div className="sf-payment-grid">
              {PAYMENTS.map((item) => (
                <button
                  key={item.id}
                  className={`sf-payment-option${payment === item.id ? ' active' : ''}`}
                  onClick={() => setPayment(item.id)}
                >
                  <item.icon size={19} />
                  <span><b>{item.label}</b><small>{item.note}</small></span>
                </button>
              ))}
            </div>
            {payment === 'upi' && <InputField label="UPI ID (optional in demo)" placeholder="yourname@upi" />}
            {payment === 'card' && (
              <div className="sf-card-fields">
                <InputField label="Card number" placeholder="0000 0000 0000 0000" />
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <InputField label="Expiry" placeholder="MM/YY" />
                  <InputField label="CVV" placeholder="•••" />
                </div>
              </div>
            )}
            <div className="sf-inline-note"><LockKeyhole size={15} /> Payments are simulated. No card or UPI details are sent anywhere.</div>
          </section>
        </div>

        <aside className="sf-summary panel sf-checkout-summary">
          <h3 className="panel-title">Your order</h3>
          <div className="sf-checkout-items">
            {lines.map((line) => (
              <div className="sf-checkout-item" key={line.key}>
                <img src={line.product.image} alt="" />
                <div><b>{line.product.name}</b><small>{line.weight} · {line.cutting || 'Standard'} × {line.quantity}</small></div>
                <b>{money(line.lineTotal)}</b>
              </div>
            ))}
          </div>
          <div className="sf-price-row"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
          {totals.discount > 0 && <div className="sf-price-row discount"><span>{coupon.code} · {couponLabel(coupon)}</span><b>− {money(totals.discount)}</b></div>}
          <div className="sf-price-row"><span>Delivery</span><b>{totals.delivery === 0 ? 'FREE' : money(totals.delivery)}</b></div>
          <div className="sf-price-row total"><span>Total</span><b>{money(totals.total)}</b></div>
          <button className="btn btn-lg btn-block" onClick={placeOrder}><CheckCircle2 size={17} /> Place order</button>
          <div className="sf-secure-note">SSL-ready checkout · {todayLabel()}</div>
        </aside>
      </div>
    </div>
  );
}
