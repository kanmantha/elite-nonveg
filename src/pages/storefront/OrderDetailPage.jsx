import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock3, MapPin, MessageCircle, Package, Phone, Truck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import EmptyState from '../../components/ui/EmptyState';
import { ORDER_STATUSES } from '../../data/seed';
import { money } from '../../utils/format';

const DEFAULT_TIMELINE = [
  { label: 'Order confirmed', time: 'Just now', done: true },
  { label: 'Packing your order', time: 'Next 30 mins', done: false },
  { label: 'Out for delivery', time: 'Your chosen slot', done: false },
  { label: 'Delivered', time: 'Slot window', done: false },
];

export default function OrderDetailPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const order = state.orders.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="container sf-not-found">
        <EmptyState
          title="Order not found"
          description="Check the order ID or view all your orders."
          action={<Link to="/orders" className="btn">View all orders</Link>}
        />
      </div>
    );
  }

  const timeline = order.timeline || DEFAULT_TIMELINE;
  const activeIndex = Math.max(
    0,
    timeline.findLastIndex((step) => step.done),
  );

  const advance = () => {
    const index = ORDER_STATUSES.indexOf(order.status);
    const next = ORDER_STATUSES[Math.min(index + 1, ORDER_STATUSES.length - 1)];
    dispatch({
      type: 'UPDATE_ORDER',
      id: order.id,
      patch: {
        status: next,
        timeline: timeline.map((step, stepIndex) => ({
          ...step,
          done: stepIndex <= Math.min(activeIndex + 1, timeline.length - 1),
          time: stepIndex === activeIndex + 1 ? 'Just now' : step.time,
        })),
      },
    });
    notify(`Status moved to ${next}`);
  };

  return (
    <div className="container sf-order-detail-page">
      <Link to="/orders" className="sf-back-link"><ArrowLeft size={15} /> All orders</Link>

      <div className="sf-order-detail-head">
        <div>
          <div className="eyebrow">Order {order.id}</div>
          <h1 className="section-title">Track your delivery</h1>
          <p className="muted">Placed {new Date(order.placedAt).toLocaleString('en-IN')} · {order.channel}</p>
        </div>
        <div className="row wrap">
          <StatusBadge value={order.status} />
          <button className="btn btn-outline btn-sm" onClick={advance} disabled={order.status === 'Delivered'}>
            Simulate next step
          </button>
        </div>
      </div>

      <div className="sf-order-detail-grid">
        <div>
          <section className="panel sf-timeline-panel">
            <h3 className="panel-title">Delivery progress</h3>
            <ol className="sf-timeline">
              {timeline.map((step, index) => (
                <li key={step.label} className={index <= activeIndex ? 'done' : ''}>
                  <span className="sf-timeline-dot">{index <= activeIndex ? <Check size={13} /> : <Clock3 size={13} />}</span>
                  <div>
                    <b>{step.label}</b>
                    <small className="subtle">{step.time}</small>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel sf-order-items-panel" style={{ marginTop: 20 }}>
            <h3 className="panel-title">Items in this order</h3>
            <div className="sf-order-item-line"><Package size={17} /><span>{order.items}</span></div>
            <div className="sf-order-item-line"><MapPin size={17} /><span>{order.address}</span></div>
            <div className="sf-order-item-line"><Truck size={17} /><span>{order.slot}{order.rider ? ` · Rider: ${order.rider}` : ''}</span></div>
            {order.note && <div className="sf-inline-note">Note: {order.note}</div>}
            <div className="sf-price-row total"><span>Order total</span><b>{money(order.total)}</b></div>
            <div className="subtle" style={{ marginTop: 8 }}>Payment: {order.payment}</div>
          </section>
        </div>

        <aside>
          <div className="panel sf-help-card">
            <h3 className="panel-title">Need help?</h3>
            <p className="muted">Our support desk can update your slot or clarify cutting instructions.</p>
            <a className="btn btn-outline btn-block" href="tel:+914000000000"><Phone size={15} /> Call support</a>
            <button className="btn btn-soft btn-block" onClick={() => notify('Support chat opened in demo mode')}>
              <MessageCircle size={15} /> Chat with us
            </button>
            <Link to="/about" className="sf-link-button">Read our freshness guarantee</Link>
          </div>
          <div className="panel sf-demo-card">
            <b>Demo mode</b>
            <p className="muted">This order lives in your browser storage. Use “Simulate next step” to see how tracking updates.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
