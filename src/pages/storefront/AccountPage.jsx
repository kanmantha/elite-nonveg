import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, LogOut, MapPin, Package, ShieldCheck, Wallet } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField } from '../../components/ui/Fields';
import { money } from '../../utils/format';

export default function AccountPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [tab, setTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [showAddress, setShowAddress] = useState(false);
  const [draft, setDraft] = useState({ label: 'Home', name: '', line: '', city: 'Hyderabad', pincode: '', phone: '' });

  const login = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPass) return notify('Enter username/email and password');
    dispatch({ type: 'LOGIN', user: { name: loginEmail.split('@')[0] || 'Elite Customer', phone: '9000000000', email: loginEmail, membership: 'Fresh Club' } });
    notify('Signed in successfully (demo)');
  };

  const register = (e) => {
    e.preventDefault();
    if (!regEmail) return notify('Enter email address');
    dispatch({ type: 'LOGIN', user: { name: regEmail.split('@')[0] || 'New Customer', phone: '', email: regEmail, membership: 'Guest' } });
    notify('Account created (demo)');
  };

  const saveAddress = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(draft.pincode)) return notify('Enter a valid 6-digit pincode');
    dispatch({ type: 'ADD_ADDRESS', address: { ...draft, id: `addr-${Date.now()}`, isDefault: state.addresses.length === 0 } });
    setShowAddress(false);
    setDraft({ label: 'Home', name: '', line: '', city: 'Hyderabad', pincode: '', phone: '' });
    notify('Address saved');
  };

  if (!state.user.signedIn) {
    return (
      <div className="en-account-auth">
        <div className="sf-page-banner"><div className="container"><div className="sf-breadcrumbs"><Link to="/">Home</Link> / <span>My account</span></div><h1>My account</h1></div></div>
        <div className="container" style={{ padding: '48px 0' }}>
          <div className="en-auth-grid">
            <form className="panel en-auth-box" onSubmit={login}>
              <h2>LOGIN</h2>
              <InputField label="Username or email address *" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
              <InputField label="Password *" type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} required />
              <div className="row-between" style={{ marginBottom: 16, fontSize: 14 }}>
                <label className="checkline"><input type="checkbox" /> Remember me</label>
                <Link to="/my-account/lost-password" className="en-link">Lost your password?</Link>
              </div>
              <button className="btn btn-block" type="submit">LOG IN</button>
              <div className="en-auth-divider"><span>OR LOGIN WITH</span></div>
              <div className="grid2">
                <button type="button" className="btn btn-outline" onClick={() => notify('Facebook login demo')}><Facebook size={16} /> FACEBOOK</button>
                <button type="button" className="btn btn-outline" onClick={() => notify('Google login demo')}>GOOGLE</button>
              </div>
            </form>

            <form className="panel en-auth-box" onSubmit={register}>
              <h2>REGISTER</h2>
              <InputField label="Email address *" type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required />
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.7 }}>A link to set a new password will be sent to your email address. Your personal data will be used to support your experience throughout this website.</p>
              <button className="btn btn-block" type="submit">REGISTER</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container sf-account-page">
      <div className="sf-page-heading row-between wrap">
        <div>
          <div className="eyebrow">My account</div>
          <h1 className="section-title">Hello, {state.user.name}</h1>
          <p className="muted">{state.user.email || state.user.phone}</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => { dispatch({ type: 'LOGOUT' }); notify('Signed out'); }}><LogOut size={15} /> Logout</button>
      </div>

      <div className="sf-account-grid">
        <div>
          <section className="panel sf-account-card">
            <h3 className="panel-title"><Package size={17} /> Recent orders</h3>
            {state.orders.slice(0, 3).map((o) => (
              <div key={o.id} className="row-between" style={{ padding: '12px 0', borderBottom: '1px solid #eee' }}>
                <div><b>{o.id}</b><div className="subtle">{o.placedAt?.slice(0, 10)} · {o.status}</div></div>
                <div style={{ textAlign: 'right' }}><b>{money(o.total)}</b><div><Link to={`/orders/${o.id}`} className="en-link">View</Link></div></div>
              </div>
            ))}
            <Link to="/orders" className="btn btn-sm btn-outline" style={{ marginTop: 14 }}>View all orders</Link>
          </section>

          <section className="panel sf-account-card">
            <div className="row-between"><h3 className="panel-title"><MapPin size={17} /> Addresses</h3><button className="sf-link-button" onClick={() => setShowAddress(!showAddress)}>+ Add new</button></div>
            <div className="sf-address-list compact">
              {state.addresses.map((a) => (
                <div key={a.id} className="sf-address-card static">
                  <div><b>{a.label} · {a.name}</b><p>{a.line}, {a.city} - {a.pincode}</p><small className="subtle">{a.phone}</small></div>
                  {!a.isDefault && <button className="sf-link-button" onClick={() => dispatch({ type: 'SET_DEFAULT_ADDRESS', id: a.id })}>Make default</button>}
                </div>
              ))}
            </div>
            {showAddress && (
              <form className="sf-address-form" onSubmit={saveAddress}>
                <InputField label="Label" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} />
                <InputField label="Full name" required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                <InputField label="Address" required className="span-2" value={draft.line} onChange={(e) => setDraft({ ...draft, line: e.target.value })} />
                <InputField label="City" value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} />
                <InputField label="Pincode" required maxLength={6} value={draft.pincode} onChange={(e) => setDraft({ ...draft, pincode: e.target.value.replace(/\D/g, '') })} />
                <InputField label="Phone" required value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
                <div className="sf-address-form-actions"><button className="btn btn-sm" type="submit">Save address</button></div>
              </form>
            )}
          </section>
        </div>

        <div>
          <section className="panel sf-account-card sf-wallet-card">
            <h3 className="panel-title"><Wallet size={17} /> My wallet</h3>
            <strong className="sf-wallet-balance">{money(state.user.wallet)}</strong>
            <p className="muted">Use wallet credits at checkout (demo).</p>
          </section>
          <section className="panel sf-account-card">
            <h3 className="panel-title"><ShieldCheck size={17} /> Account details</h3>
            <p className="muted">Membership: <b>{state.user.membership}</b></p>
            <p className="muted">Referral code: <b>{state.user.referralCode}</b></p>
            <div className="sf-account-links" style={{ marginTop: 12 }}>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/compare">Compare</Link>
              <Link to="/membership">Membership Plan</Link>
              <Link to="/orders">Orders</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
