import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown, GitCompareArrows, Heart, Menu, Phone, Search, ShoppingBag, User, X,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useUi } from '../../app/UiContext';
import { money } from '../../utils/format';
import { cartTotals, hydrateCart } from '../../utils/pricing';

const NAV = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'FISH', to: '/shop?category=fish' },
  { label: 'CHICKEN', to: '/shop?category=chicken' },
  { label: 'MUTTON', to: '/shop?category=mutton' },
  { label: 'EGGS', to: '/shop?category=eggs' },
  { label: 'CONTACT US', to: '/contact-us' },
];

export default function SiteHeader() {
  const navigate = useNavigate();
  const { state } = useStore();
  const { setCartOpen, mobileMenuOpen, setMobileMenuOpen } = useUi();
  const [query, setQuery] = useState('');
  const [catOpen, setCatOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState('All Categories');
  const catRef = useRef(null);

  const lines = hydrateCart(state.cart, state.products);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const coupon = state.coupons.find((c) => c.code.toLowerCase() === state.couponCode.toLowerCase() && c.status === 'Active');
  const { total } = cartTotals(lines, coupon);
  const categories = useMemo(() => ['All Categories', ...new Set(state.products.map((p) => p.category))], [state.products]);

  useEffect(() => {
    const close = (e) => { if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCat !== 'All Categories') {
      const match = { 'Chicken': 'chicken', 'Mutton': 'mutton', 'Fish': 'fish', 'Seafood': 'seafood', 'Eggs': 'eggs' }[selectedCat];
      if (match) params.set('category', match);
    }
    navigate(`/shop${params.toString() ? `?${params}` : ''}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="en-header">
      <div className="en-topbar">
        <div className="container en-topbar-inner">
          <div className="en-topbar-left">
            <span><Phone size={13} /> Get Your Order Delivered By Calling on <a href="tel:8886522260"><b>8886522260</b></a></span>
          </div>
          <div className="en-topbar-right">
            <span>Free Shipping on Order Above Rs.699</span>
            <Link to="/contact-us">Need Help?</Link>
          </div>
        </div>
      </div>

      <div className="container en-mainbar">
        <button className="en-mobile-toggle only-mobile" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu"><Menu size={22} /></button>

        <Link to="/" className="en-brand" aria-label="Elite Nonveg home">
          <span className="en-brand-icon">EN</span>
          <span className="en-brand-text"><b>ELITE</b><span>NON-VEG</span><small>Fresh & Hygienic</small></span>
        </Link>

        <form className="en-search hide-mobile" onSubmit={submitSearch}>
          <div className="en-search-cat" ref={catRef}>
            <button type="button" onClick={() => setCatOpen(!catOpen)}>
              {selectedCat} <ChevronDown size={14} />
            </button>
            {catOpen && (
              <div className="en-search-cat-menu">
                {categories.map((cat) => (
                  <button key={cat} type="button" onClick={() => { setSelectedCat(cat); setCatOpen(false); }}>{cat}</button>
                ))}
              </div>
            )}
          </div>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SEARCH" aria-label="Search products" />
          <button type="submit" className="en-search-btn" aria-label="Search"><Search size={18} /></button>
        </form>

        <div className="en-actions">
          <Link to="/account" className="en-action hide-mobile" aria-label="My account">
            <User size={22} />
            <span className="en-action-text"><small>Login / Register</small><b>My Account</b></span>
          </Link>
          <Link to="/compare" className="en-action" aria-label="Compare">
            <span className="en-action-icon"><GitCompareArrows size={20} />{state.compare.length > 0 && <i>{state.compare.length}</i>}</span>
          </Link>
          <Link to="/wishlist" className="en-action" aria-label="Wishlist">
            <span className="en-action-icon"><Heart size={20} />{state.wishlist.length > 0 && <i>{state.wishlist.length}</i>}</span>
          </Link>
          <button className="en-action en-cart-btn" onClick={() => setCartOpen(true)} aria-label="Cart">
            <span className="en-action-icon"><ShoppingBag size={20} />{count > 0 && <i>{count}</i>}</span>
            <span className="en-action-text hide-mobile"><small>Shopping Cart</small><b>{money(total)}</b></span>
          </button>
        </div>
      </div>

      <nav className="en-nav hide-mobile">
        <div className="container en-nav-inner">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `en-nav-link${isActive ? ' active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="en-mobile-menu">
          <div className="en-mobile-menu-head">
            <span className="en-brand-text"><b>ELITE</b> NON-VEG</span>
            <button className="icon-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
          </div>
          <form className="en-mobile-search" onSubmit={submitSearch}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." />
            <button type="submit"><Search size={18} /></button>
          </form>
          <div className="en-mobile-links">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMobileMenuOpen(false)}>{item.label}</NavLink>
            ))}
            <NavLink to="/wishlist" onClick={() => setMobileMenuOpen(false)}>WISHLIST ({state.wishlist.length})</NavLink>
            <NavLink to="/compare" onClick={() => setMobileMenuOpen(false)}>COMPARE ({state.compare.length})</NavLink>
            <NavLink to="/account" onClick={() => setMobileMenuOpen(false)}>LOGIN / REGISTER</NavLink>
            <NavLink to="/orders" onClick={() => setMobileMenuOpen(false)}>MY ORDERS</NavLink>
            <NavLink to="/admin" onClick={() => setMobileMenuOpen(false)}>ADMIN</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
