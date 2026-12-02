import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ClipboardList,
  Download,
  LayoutDashboard,
  Menu,
  Package,
  RotateCcw,
  Settings,
  Sparkles,
  Store,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { titleCase } from '../../utils/format';

const MENU = [
  {
    group: 'Overview',
    icon: LayoutDashboard,
    items: [
      { label: 'Dashboard', to: '/admin' },
      { label: 'Analytics & Reports', to: '/admin/analytics' },
      { label: 'AI Demand Forecast', to: '/admin/forecast' },
    ],
  },
  {
    group: 'Orders & POS',
    icon: ClipboardList,
    items: [
      { label: 'Order Board', to: '/admin/orders' },
      { label: 'POS & Label Print', to: '/admin/orders?view=pos' },
      { label: 'Fish Pre-Bookings', to: '/admin/orders?view=prebook' },
    ],
  },
  {
    group: 'Products & Stock',
    icon: Package,
    items: [
      { label: 'All Products', to: '/admin/products' },
      { label: 'Categories & Cutting', to: '/admin/categories' },
      { label: 'Inventory & Stock', to: '/admin/inventory' },
      { label: 'Suppliers & Vendors', to: '/admin/vendors' },
      { label: 'Purchase Orders', to: '/admin/purchases' },
    ],
  },
  {
    group: 'Customers & CRM',
    icon: Users,
    items: [
      { label: 'Customers', to: '/admin/customers' },
      { label: 'Drop-off Leads', to: '/admin/customers?view=leads' },
      { label: 'Support Tickets', to: '/admin/support' },
      { label: 'Bulk & Corporate Orders', to: '/admin/bulk-orders' },
      { label: 'Reviews & Comments', to: '/admin/reviews' },
    ],
  },
  {
    group: 'Growth & Loyalty',
    icon: Sparkles,
    items: [
      { label: 'Social Studio', to: '/admin/growth?view=social' },
      { label: 'SEO & Auto-Blog', to: '/admin/growth?view=seo' },
      { label: 'WhatsApp & Offers', to: '/admin/growth?view=offers' },
      { label: 'Membership & Rewards', to: '/admin/membership' },
    ],
  },
  {
    group: 'Delivery & Quality',
    icon: Truck,
    items: [
      { label: 'Riders & KYC', to: '/admin/riders' },
      { label: 'Quality & Hygiene', to: '/admin/quality' },
    ],
  },
  {
    group: 'Finance',
    icon: Settings,
    items: [
      { label: 'Expenses & Payouts', to: '/admin/expenses' },
      { label: 'Invoices & Tax', to: '/admin/invoices' },
    ],
  },
  {
    group: 'Administration',
    icon: Settings,
    items: [
      { label: 'Team & Permissions', to: '/admin/team' },
      { label: 'Security & Compliance', to: '/admin/security' },
      { label: 'Delivery & Payments', to: '/admin/settings' },
    ],
  },
];

const ROLE_ACCESS = {
  Owner: null,
  Operations: [
    'Dashboard', 'Analytics & Reports', 'AI Demand Forecast',
    'Order Board', 'POS & Label Print', 'Fish Pre-Bookings',
    'All Products', 'Categories & Cutting', 'Inventory & Stock', 'Suppliers & Vendors', 'Purchase Orders',
    'Riders & KYC', 'Quality & Hygiene', 'Expenses & Payouts', 'Invoices & Tax', 'Security & Compliance', 'Delivery & Payments',
  ],
  Growth: [
    'Dashboard', 'Analytics & Reports', 'AI Demand Forecast',
    'Customers', 'Drop-off Leads', 'Support Tickets', 'Bulk & Corporate Orders',
    'Reviews & Comments', 'Social Studio', 'SEO & Auto-Blog', 'WhatsApp & Offers',
    'Membership & Rewards',
  ],
};

export default function AdminLayout() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleMenu = MENU.map((group) => ({
    ...group,
    items: group.items.filter((item) => !ROLE_ACCESS[state.adminRole] || ROLE_ACCESS[state.adminRole].includes(item.label)),
  })).filter((group) => group.items.length > 0);

  const currentLabel = location.pathname.split('/').filter(Boolean)[1] || 'dashboard';

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'elite-nonveg-demo-backup.json';
    anchor.click();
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
        <nav>
          {visibleMenu.map((group) => (
            <div className="ad-nav-group" key={group.group}>
              <div className="ad-nav-title"><group.icon size={15} /> {group.group}</div>
              {group.items.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) => `ad-nav-item${isActive ? ' active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <Link to="/" className="ad-back-link"><Store size={15} /> Back to storefront</Link>
      </aside>

      <main className="ad-main">
        <header className="ad-header">
          <button className="icon-btn only-mobile" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle sidebar">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="ad-crumb">
            <b>{titleCase(currentLabel)}</b> <span>/ Elite Nonveg Admin</span>
          </div>
          <div className="ad-header-actions">
            <label className="ad-role-select">
              <span>View as</span>
              <select value={state.adminRole} onChange={(event) => dispatch({ type: 'SET_ADMIN_ROLE', role: event.target.value })}>
                <option>Owner</option>
                <option>Operations</option>
                <option>Growth</option>
              </select>
              <ChevronDown size={14} />
            </label>
            <span className="badge badge-red"><span className="dot" /> Demo mode</span>
            <button className="btn btn-outline btn-sm" onClick={exportBackup}><Download size={14} /> Export</button>
            <button
              className="btn btn-outline btn-sm hide-mobile"
              onClick={() => {
                if (window.confirm('Reset all demo data to the original seed records?')) {
                  dispatch({ type: 'RESET' });
                  notify('Demo data reset');
                }
              }}
            >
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
