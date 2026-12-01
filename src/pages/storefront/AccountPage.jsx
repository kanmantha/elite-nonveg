import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Gift,
  Heart,
  LogOut,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField } from '../../components/ui/Fields';
import { MEMBERSHIP_PLANS } from '../../data/categories';
import { money } from '../../utils/format';

export default function AccountPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [draft, setDraft] = useState({ label: 'Home', name: '', line: '', city: 'Hyderabad', pincode: '', phone: '' });

  const login = (event) => {
    event.preventDefault();
    if (!otpSent) {
      if (phone.replace(/\D/g, '').length !== 10) return notify('Enter a valid 10-digit mobile number');
      setOtpSent(true);
      notify('Demo OTP is 1234');
      return;
    }
    if (otp !== '1234') return notify('Incorrect OTP. Use 1234 in this demo.');
    dispatch({ type: 'LOGIN', user: { name: 'Elite Customer', phone, email: 'customer@example.com', membership: 'Fresh Club' } });
    notify('Signed in successfully');
  };

  const saveAddress = (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(draft.pincode)) return notify('Enter a valid 6-digit pincode');
    dispatch({
      type: 'ADD_ADDRESS',
      address: { ...draft, id: `addr-${Date.now()}`, isDefault: state.addresses.length === 0 },
    });
    setShowAddressForm(false);
    setDraft({ label: 'Home', name: '', line: '', city: 'Hyderabad', pincode: '', phone: '' });
    notify('Address saved');
  };

  if (!state.user.signedIn) {
    return (
      <div className="sf-auth-page">
        <div className="sf-auth-card panel">
          <div className="sf-auth-icon"><ShieldCheck size={26} /></div>
          <div className="eyebrow">Welcome back</div>
          <h1 className="section-title">Sign in to your account</h1>
          <p className="muted">Demo login uses a fixed OTP — no SMS is sent.</p>
          <form onSubmit={login} className="sf-auth-form">
            <InputField
              label="Mobile number"
              value={phone}
              onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              required
            />
            {otpSent && (
              <InputField
                label="Enter OTP"
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="Demo OTP: 1234"
                required
              />
            )}
            <button className="btn btn-lg btn-block" type="submit">{otpSent ? 'Verify & sign in' : 'Send OTP'}</button>
          </form>
          <div className="sf-auth-perks">
            <span><Package size={14} /> Track orders</span>
            <span><MapPin size={14} /> Saved addresses</span>
            <span><Heart size={14} /> Wishlist</span>
          </div>
        </div>
      </div>
    );
  }

  const plan = MEMBERSHIP_PLANS.find((item) => item.name === state.user.membership);

  return (
    <div className="container sf-account-page">
      <div className="sf-page-heading row-between wrap">
        <div>
          <div className="eyebrow">My account</div>
          <h1 className="section-title">Hello, {state.user.name}</h1>
          <p className="muted">{state.user.phone} · {state.user.email}</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => { dispatch({ type: 'LOGOUT' }); notify('Signed out'); }}>
          <LogOut size={15} /> Sign out
        </button>
      </div>

      <div className="sf-account-grid">
        <div>
          <section className="panel sf-account-card">
            <div className="row-between">
              <h3 className="panel-title"><BadgeCheck size={17} /> Membership</h3>
              <span className="badge badge-red">{state.user.membership}</span>
            </div>
            <p className="muted">{plan ? `${plan.period} plan · ₹${plan.price}` : 'Guest account'}</p>
            <Link to="/membership" className="btn btn-sm btn-soft">View benefits</Link>
          </section>

          <section className="panel sf-account-card">
            <div className="row-between">
              <h3 className="panel-title"><MapPin size={17} /> Addresses</h3>
              <button className="sf-link-button" onClick={() => setShowAddressForm(!showAddressForm)}>+ Add new</button>
            </div>
            <div className="sf-address-list compact">
              {state.addresses.map((address) => (
                <div className="sf-address-card static" key={address.id}>
                  <div>
                    <b>{address.label} · {address.name} {address.isDefault && <span className="badge badge-green">Default</span>}</b>
                    <p>{address.line}, {address.city} - {address.pincode}</p>
                    <small className="subtle">{address.phone}</small>
                  </div>
                  {!address.isDefault && (
                    <button className="sf-link-button" onClick={() => dispatch({ type: 'SET_DEFAULT_ADDRESS', id: address.id })}>
                      Make default
                    </button>
                  )}
                </div>
              ))}
            </div>
            {showAddressForm && (
              <form className="sf-address-form" onSubmit={saveAddress}>
                <InputField label="Label" value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} />
                <InputField label="Full name" required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
                <InputField label="Flat, building, street" required value={draft.line} onChange={(event) => setDraft({ ...draft, line: event.target.value })} />
                <InputField label="Pincode" required maxLength={6} value={draft.pincode} onChange={(event) => setDraft({ ...draft, pincode: event.target.value.replace(/\D/g, '') })} />
                <InputField label="Mobile" required value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
                <div className="sf-address-form-actions"><button className="btn btn-sm" type="submit">Save address</button></div>
              </form>
            )}
          </section>
        </div>

        <div>
          <section className="panel sf-account-card sf-wallet-card">
            <div className="row-between">
              <h3 className="panel-title"><Wallet size={17} /> Elite wallet</h3>
              <Sparkles size={18} />
            </div>
            <strong className="sf-wallet-balance">{money(state.user.wallet)}</strong>
            <p className="muted">Wallet credit is added from membership perks and referral rewards.</p>
          </section>

          <section className="panel sf-account-card">
            <h3 className="panel-title"><Gift size={17} /> Refer a friend</h3>
            <p className="muted">Share your code. Your friend gets ₹100 off their first order above ₹899; you get {state.settings.referralPercent}% wallet credit.</p>
            <div className="sf-referral-code">{state.user.referralCode}</div>
            <button
              className="btn btn-sm btn-outline"
              onClick={() => { navigator.clipboard?.writeText(state.user.referralCode); notify('Referral code copied'); }}
            >
              Copy code
            </button>
          </section>

          <section className="panel sf-account-card">
            <h3 className="panel-title">Quick links</h3>
            <div className="sf-account-links">
              <Link to="/orders"><Package size={15} /> Orders & tracking</Link>
              <Link to="/wishlist"><Heart size={15} /> Wishlist</Link>
              <Link to="/membership"><BadgeCheck size={15} /> Membership plans</Link>
              <Link to="/rider-join"><ShieldCheck size={15} /> Become a rider</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
