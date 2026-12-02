import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ChevronDown, ClipboardList, Download, LayoutDashboard, Menu, Package, RotateCcw,
  Settings, ShieldCheck, Sparkles, Store, Truck, Users, Wallet, X,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { titleCase } from '../../utils/format';

const MENU = [
  { group: 'Overview', icon: LayoutDashboard, items: [
    { label: 'Dashboard', to: '/admin' },
    { label: 'Analytics & Reports', to: '/admin/analytics' },
    { label: 'AI Demand Forecast', to: '/admin/forecast' },
  ]},
  { group: 'Orders & POS', icon: ClipboardList, items: [
    { label: 'Order Board', to: '/admin/orders' },
    { label: 'POS & Label Print', to: '/admin/orders?view=pos' },
    { label: 'Fish Pre-Bookings', to: '/admin/orders?view=prebook' },
  ]},
  { group: 'Products & Stock', icon: Package, items: [
    { label: 'All Products', to: '/admin/products' },
    { label: 'Categories & Cutting', to: '/admin/categories' },
    { label: 'Inventory & Stock', to: '/admin/inventory' },
    { label: 'Stock Ledger', to: '/admin/stock-ledger' },
    { label: 'Stock Adjustments', to: '/admin/stock-adjustments' },
    { label: 'Suppliers & Vendors', to: '/admin/vendors' },
    { label: 'Purchase Orders', to: '/admin/purchases' },
    { label: 'GRN / Receiving', to: '/admin/grn' },
    { label: 'Purchase Returns', to: '/admin/purchase-returns' },
  ]},
  { group: 'Customers & CRM', icon: Users, items: [
    { label: 'Customers', to: '/admin/customers' },
    { label: 'Drop-off Leads', to: '/admin/customers?view=leads' },
    { label: 'Support Tickets', to: '/admin/support' },
    { label: 'Bulk & Corporate Orders', to: '/admin/bulk-orders' },
    { label: 'Reviews & Comments', to: '/admin/reviews' },
  ]},
  { group: 'Growth & Loyalty', icon: Sparkles, items: [
    { label: 'Social Studio', to: '/admin/growth?view=social' },
    { label: 'SEO & Auto-Blog', to: '/admin/growth?view=seo' },
    { label: 'WhatsApp & Offers', to: '/admin/growth?view=offers' },
    { label: 'Membership & Rewards', to: '/admin/membership' },
  ]},
  { group: 'Delivery & Quality', icon: Truck, items: [
    { label: 'Riders & KYC', to: '/admin/riders' },
    { label: 'Quality & Hygiene', to: '/admin/quality' },
  ]},
  { group: 'Finance', icon: Wallet, items: [
    { label: 'Expenses & Payouts', to: '/admin/expenses' },
    { label: 'Invoices & Tax', to: '/admin/invoices' },
    { label: 'Credit Notes', to: '/admin/credit-notes' },
    { label: 'Refunds', to: '/admin/refunds' },
    { label: 'Supplier Payments', to: '/admin/supplier-payments' },
  ]},
  { group: 'Administration', icon: ShieldCheck, items: [
    { label: 'Team & Permissions', to: '/admin/team' },
    { label: 'Audit Logs', to: '/admin/audit-logs' },
    { label: 'Security & Compliance', to: '/admin/security' },
    { label: 'Delivery & Payments', to: '/admin/settings' },
  ]},
];

const ROLE_ACCESS = {
  Owner: null,
  Operations: new Set([
    'Dashboard','Analytics & Reports','AI Demand Forecast','Order Board','POS & Label Print','Fish Pre-Bookings',
    'All Products','Categories & Cutting','Inventory & Stock','Stock Ledger','Stock Adjustments','Suppliers & Vendors','Purchase Orders','GRN / Receiving','Purchase Returns',
    'Riders & KYC','Quality & Hygiene','Expenses & Payouts','Invoices & Tax','Credit Notes','Refunds','Supplier Payments','Audit Logs','Security & Compliance','Delivery & Payments',
  ]),
  Growth: new Set([
    'Dashboard','Analytics & Reports','AI Demand Forecast','Customers','Drop-off Leads','Support Tickets','Bulk & Corporate Orders',
    'Reviews & Comments','Social Studio','SEO & Auto-Blog','WhatsApp & Offers','Membership & Rewards',
  ]),
};

function isGroupActive(group, pathname, search) {
  const full = pathname + search;
  return group.items.some((item) => item.to === full || (item.to === '/admin' ? pathname === '/admin' : pathname.startsWith(item.to.split('?')[0]) && (!item.to.includes('?') || full === item.to)));
}

export default function AdminLayout() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({});

  const visibleMenu = MENU.map((g) => ({ ...g, items: g.items.filter((i) => !ROLE_ACCESS[state.adminRole] || ROLE_ACCESS[state.adminRole].has(i.label)) }))
    .filter((g) => g.items.length > 0);

  useEffect(() => {
    setOpenGroups((prev) => {
      const next = { ...prev };
      visibleMenu.forEach((g) => { if (isGroupActive(g, location.pathname, location.search)) next[g.group] = true; });
      return next;
    });
  }, [location.pathname, location.search, state.adminRole]);

  const currentLabel = location.pathname.split('/').filter(Boolean)[1] || 'dashboard';
  const toggleGroup = (group) => setOpenGroups((p) => ({ ...p, [group]: !p[group] }));

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'elite-nonveg-demo-backup.json'; a.click();
    URL.revokeObjectURL(url);
    notify('Demo data exported as JSON');
  };

  return (
    <div className="ad-app">
      <aside className={`ad-side${mobileOpen ? ' is-open' : ''}`}>
        <div className="ad-brand">
          <Link to="/" className="ad-brand-name">ELITE <b>NONVEG</b></Link>
          <small>Operations Control Center</small>
        </div>
        <nav className="ad-nav">
          {visibleMenu.map((group) => {
            const open = openGroups[group.group] ?? isGroupActive(group, location.pathname, location.search);
            return (
              <div className={`ad-nav-group${open ? ' is-open' : ''}`} key={group.group}>
                <button className="ad-nav-title ad-nav-title-btn" onClick={() => toggleGroup(group.group)}>
                  <span className="ad-nav-title-left"><group.icon size={15} /> {group.group}</span>
                  <ChevronDown size={14} className={`ad-nav-caret${open ? ' open' : ''}`} />
                </button>
                <div className="ad-nav-items" style={{ maxHeight: open ? `${group.items.length * 44}px` : '0px' }}>
                  {group.items.map((item) => (
                    <NavLink key={item.label} to={item.to} end={item.to === '/admin'}
                      className={({ isActive }) => `ad-nav-item${isActive ? ' active' : ''}`}
                      onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
        <Link to="/" className="ad-back-link"><Store size={15} /> Back to storefront</Link>
      </aside>

      <main className="ad-main">
        <header className="ad-header">
          <button className="icon-btn only-mobile" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle sidebar">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="ad-crumb"><b>{titleCase(currentLabel.replace(/-/g, ' '))}</b> <span>/ Elite Nonveg Admin</span></div>
          <div className="ad-header-actions">
            <label className="ad-role-select">
              <span>View as</span>
              <select value={state.adminRole} onChange={(e) => dispatch({ type: 'SET_ADMIN_ROLE', role: e.target.value })}>
                <option>Owner</option><option>Operations</option><option>Growth</option>
              </select>
              <ChevronDown size={14} />
            </label>
            <span className="badge badge-red"><span className="dot" /> Demo mode</span>
            <button className="btn btn-outline btn-sm" onClick={exportBackup}><Download size={14} /> Export</button>
            <button className="btn btn-outline btn-sm hide-mobile" onClick={() => { if (window.confirm('Reset all demo data to the original seed records?')) { dispatch({ type: 'RESET' }); notify('Demo data reset'); } }}>
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </header>
        <div className="ad-content">
          <Outlet />
          <footer className="ad-footer">
            <span>Elite Nonveg Control Center · React prototype, API-ready state shape</span>
            <span>Razorpay · WhatsApp · SMS · AI are configuration previews, not live integrations</span>
          </footer>
        </div>
      </main>
      {mobileOpen && <button className="ad-mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close sidebar" />}
    </div>
  );
}
