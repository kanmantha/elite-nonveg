import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ClipboardList,
  Fish,
  PackageCheck,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { ORDER_STATUSES } from '../../data/seed';
import StatusBadge from '../../components/ui/StatusBadge';
import { compactNumber, money } from '../../utils/format';

const WEEK = [
  { label: 'Mon', value: 54 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 61 },
  { label: 'Thu', value: 79 },
  { label: 'Fri', value: 92 },
  { label: 'Sat', value: 100 },
  { label: 'Sun', value: 84 },
];

export default function AdminDashboardPage() {
  const { state } = useStore();
  const revenue = state.orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = state.products.filter((product) => product.stock <= product.lowThreshold);
  const prebook = state.products.filter((product) => product.prebook);
  const openOrders = state.orders.filter((order) => order.status !== 'Delivered' && order.status !== 'Cancelled');

  const statCards = [
    { label: 'Today\'s revenue', value: money(revenue), change: '+12.4%', icon: TrendingUp, tone: 'red' },
    { label: 'Orders to process', value: openOrders.length, change: `${state.orders.length} total`, icon: ShoppingBag, tone: 'dark' },
    { label: 'Active customers', value: compactNumber(state.customers.length * 142), change: '+8.1%', icon: Users, tone: 'green' },
    { label: 'Low-stock items', value: lowStock.length, change: 'Needs attention', icon: PackageCheck, tone: 'amber' },
  ];

  return (
    <div className="ad-dashboard">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Welcome back, {state.adminRole}</div>
          <h1 className="ad-page-title">Good morning — here's your store today.</h1>
          <p className="muted">Live demo data from your browser. Changes appear across the storefront instantly.</p>
        </div>
        <Link to="/admin/orders" className="btn">Open order board <ArrowUpRight size={16} /></Link>
      </div>

      <div className="ad-stat-grid">
        {statCards.map((card) => (
          <article className="ad-stat-card" key={card.label}>
            <div className="ad-stat-top">
              <span className={`ad-stat-icon ${card.tone}`}><card.icon size={18} /></span>
              <span className="badge">{card.change}</span>
            </div>
            <strong>{card.value}</strong>
            <span className="muted">{card.label}</span>
          </article>
        ))}
      </div>

      <div className="ad-dash-grid">
        <section className="panel ad-panel">
          <div className="row-between">
            <div>
              <h3 className="panel-title">Weekly order volume</h3>
              <span className="subtle">Indexed to the busiest day</span>
            </div>
            <span className="badge badge-green"><span className="dot" /> Healthy</span>
          </div>
          <div className="ad-chart">
            {WEEK.map((day) => (
              <div className="ad-chart-col" key={day.label}>
                <div className="ad-chart-bar" style={{ height: `${day.value}%` }}><span>{day.value}</span></div>
                <small>{day.label}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="panel ad-panel">
          <div className="row-between">
            <h3 className="panel-title">Order pipeline</h3>
            <Link to="/admin/orders" className="sf-link-button">View board</Link>
          </div>
          <div className="ad-pipeline">
            {ORDER_STATUSES.filter((status) => status !== 'Cancelled').map((status) => {
              const count = state.orders.filter((order) => order.status === status).length;
              return (
                <div className="ad-pipeline-row" key={status}>
                  <StatusBadge value={status} dot />
                  <div className="ad-progress-track"><span style={{ width: `${Math.max(8, count * 22)}%` }} /></div>
                  <b>{count}</b>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="ad-dash-grid ad-dash-grid-lower">
        <section className="panel ad-panel">
          <div className="row-between">
            <div>
              <h3 className="panel-title"><ClipboardList size={16} /> Recent orders</h3>
              <span className="subtle">Newest first</span>
            </div>
            <Link to="/admin/orders" className="sf-link-button">All orders</Link>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {state.orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td><b>{order.id}</b></td>
                    <td>{order.customer}</td>
                    <td>{money(order.total)}</td>
                    <td><StatusBadge value={order.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div>
          <section className="panel ad-panel">
            <h3 className="panel-title">Attention needed</h3>
            <div className="ad-attention-list">
              {lowStock.slice(0, 4).map((product) => (
                <Link to="/admin/products" key={product.id} className="ad-attention-row">
                  <span className="ad-attention-icon amber"><PackageCheck size={15} /></span>
                  <div><b>{product.name}</b><small>Only {product.stock} left in stock</small></div>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
              <Link to="/admin/orders?view=prebook" className="ad-attention-row">
                <span className="ad-attention-icon blue"><Fish size={15} /></span>
                <div><b>{prebook.length} pre-book items</b><small>Fish cutoff at {state.settings.fishCutoff}</small></div>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>

          <section className="panel ad-panel" style={{ marginTop: 20 }}>
            <h3 className="panel-title">Quick actions</h3>
            <div className="ad-quick-actions">
              <Link to="/admin/products"><ShoppingBag size={16} /> Add a product</Link>
              <Link to="/admin/growth?view=offers"><TrendingUp size={16} /> Create a coupon</Link>
              <Link to="/admin/customers?view=leads"><Users size={16} /> Follow up leads</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
