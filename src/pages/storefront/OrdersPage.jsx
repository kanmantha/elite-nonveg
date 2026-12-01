import { Link } from 'react-router-dom';
import { ArrowRight, Package } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import StatusBadge from '../../components/ui/StatusBadge';
import EmptyState from '../../components/ui/EmptyState';
import { money } from '../../utils/format';

export default function OrdersPage() {
  const { state } = useStore();

  return (
    <div className="container sf-orders-page">
      <div className="sf-page-heading">
        <div className="eyebrow">Your purchases</div>
        <h1 className="section-title">Orders & tracking</h1>
        <p className="muted">Follow every order from our kitchen to your doorstep.</p>
      </div>

      {state.orders.length === 0 ? (
        <EmptyState title="No orders yet" description="Your orders will appear here." action={<Link to="/shop" className="btn">Start shopping</Link>} />
      ) : (
        <div className="sf-order-list">
          {state.orders.map((order) => (
            <Link to={`/orders/${order.id}`} className="sf-order-row" key={order.id}>
              <span className="sf-order-icon"><Package size={20} /></span>
              <div className="sf-order-main">
                <div className="row wrap" style={{ gap: 8 }}>
                  <b>{order.id}</b>
                  <StatusBadge value={order.status} />
                </div>
                <p className="muted">{order.items}</p>
                <small className="subtle">{order.slot} · {order.channel}</small>
              </div>
              <div className="sf-order-meta">
                <b>{money(order.total)}</b>
                <span className="sf-text-link">Track <ArrowRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
