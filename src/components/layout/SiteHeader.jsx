import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Heart,
  LayoutDashboard,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  UserRound,
  X,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';
import { cartTotals, hydrateCart } from '../../utils/pricing';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Chicken', to: '/shop?category=chicken' },
  { label: 'Mutton', to: '/shop?category=mutton' },
  { label: 'Fish & Seafood', to: '/shop?category=fish' },
  { label: 'Ready-to-Cook', to: '/shop?category=ready-to-cook' },
  { label: 'Pickles', to: '/shop?category=pickles' },
];

export default function SiteHeader() {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const { setCartOpen, notificationsOpen, setNotificationsOpen, mobileMenuOpen, setMobileMenuOpen } = useUi();
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  const lines = hydrateCart(state.cart, state.products);
  const { total } = cartTotals(lines, null);
  const cartCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const unread = state.notifications.filter((item) => !item.read).length;
  const suggestions = query.trim()
    ? state.products
        .filter((product) => `${product.name} ${product.category} ${product.sku}`.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5)
    : [];

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <header className="sf-header">
      <div className="sf-topbar">
        <div className="container sf-topbar-inner">
          <span>Fresh-cut on order · Insulated doorstep delivery across Hyderabad</span>
          <div className="row">
            <a href="tel:+914000000000" className="hide-mobile">
              <Phone size={13} /> 1800 123 4567
            </a>
            <span className="sf-top-divider" />
            <Link to="/admin">
              <LayoutDashboard size={13} /> Admin
            </Link>
            <Link to="/rider">
              <Truck size={13} /> Rider
            </Link>
          </div>
        </div>
      </div>

      <div className="container sf-mainbar">
        <button className="icon-btn only-mobile" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <Link to="/" className="sf-brand" aria-label="Elite Nonveg home">
          <span className="sf-brand-mark">EN</span>
          <span>
            <b>ELITE</b> NONVEG
            <small>Fresh from the source</small>
          </span>
        </Link>

        <nav className={`sf-nav${mobileMenuOpen ? ' is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/membership" onClick={() => setMobileMenuOpen(false)}>
            Membership
          </NavLink>
          <NavLink to="/rider-join" onClick={() => setMobileMenuOpen(false)}>
            Rider Join Us
          </NavLink>
        </nav>

        <form className="sf-search" onSubmit={submitSearch}>
          <Search size={17} />
          <input
            ref={searchRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search chicken, fish, pickles…"
            aria-label="Search products"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
          {suggestions.length > 0 && (
            <div className="sf-search-results">
              {suggestions.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    navigate(`/product/${product.id}`);
                  }}
                >
                  <img src={product.image} alt="" />
                  <span>
                    <b>{product.name}</b>
                    <small>{product.category} · {money(product.price)}</small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </form>

        <div className="sf-header-actions">
          <div className="sf-notification-wrap">
            <button
              className="sf-icon-action"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="Notifications"
            >
              <Bell size={19} />
              {unread > 0 && <span className="sf-count">{unread}</span>}
            </button>
            {notificationsOpen && (
              <div className="sf-popover">
                <div className="row-between">
                  <b>Notifications</b>
                  <button
                    className="sf-link-button"
                    onClick={() => dispatch({ type: 'MARK_NOTIFICATIONS_READ' })}
                  >
                    Mark all read
                  </button>
                </div>
                {state.notifications.slice(0, 5).map((item) => (
                  <div key={item.id} className={`sf-notification${item.read ? '' : ' unread'}`}>
                    <b>{item.title}</b>
                    <p>{item.body}</p>
                    <small>{item.time}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link to="/wishlist" className="sf-icon-action hide-mobile" aria-label="Wishlist">
            <Heart size={19} />
            {state.wishlist.length > 0 && <span className="sf-count">{state.wishlist.length}</span>}
          </Link>
          <Link to="/account" className="sf-icon-action hide-mobile" aria-label="Account">
            <UserRound size={19} />
          </Link>
          <button className="sf-cart-button" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={18} />
            <span className="hide-mobile">Cart</span>
            {cartCount > 0 && <span className="sf-cart-total">{money(total)}</span>}
            {cartCount > 0 && <span className="sf-count">{cartCount}</span>}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <button className="sf-mobile-backdrop" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" />
      )}
    </header>
  );
}
