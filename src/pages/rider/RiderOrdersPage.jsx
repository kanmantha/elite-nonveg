import { useState } from 'react';
import { CheckCircle2, Clock3, MapPin, Navigation, PackageCheck, Phone } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

export default function RiderOrdersPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [filter, setFilter] = useState('Assigned');
  const rider = state.activeRider;
  const assigned = state.orders.filter((order) => order.rider === rider || (!order.rider && order.status !== 'Delivered'));

  const stages = ['Assigned', 'Picked up', 'Delivered'];
  const visible = assigned.filter((order) => {
    if (filter === 'Assigned') return order.status !== 'Delivered';
    if (filter === 'Picked up') return ['Packing', 'Ready for dispatch', 'Out for delivery'].includes(order.status);
    return order.status === 'Delivered';
  });

  const complete = (order) => {
    dispatch({
      type: 'UPDATE_ORDER',
      id: order.id,
      patch: { status: 'Delivered', deliveredAt: new Date().toISOString() },
    });
    dispatch({
      type: 'PUSH_NOTIFICATION',
      notification: { id: Date.now(), title: 'Delivery completed', body: `Order ${order.id} marked delivered by ${rider}.`, time: 'Just now', read: false },
    });
    notify(`${order.id} marked as delivered`);
  };

  return (
    <div className="rd-page">
      <div className="rd-page-head">
        <div>
          <div className="eyebrow">Delivery partner · {rider}</div>
          <h1 className="rd-title">Assigned orders</h1>
          <p className="muted">Confirm each handover so the customer's live tracking stays accurate.</p>
        </div>
        <div className="rd-stat-chips">
          <span><b>{assigned.filter((order) => order.status !== 'Delivered').length}</b> pending</span>
          <span><b>{assigned.filter((order) => order.status === 'Delivered').length}</b> delivered today</span>
        </div>
      </div>

      <div className="rd-tabs">
        {stages.map((stage) => (
          <button key={stage} className={filter === stage ? 'active' : ''} onClick={() => setFilter(stage)}>{stage}</button>
        ))}
      </div>

      <div className="rd-order-grid">
        {visible.length === 0 && <div className="empty"><PackageCheck size={26} /><b>No {filter.toLowerCase()} orders</b><p className="muted">New assignments will appear here.</p></div>}
        {visible.map((order) => (
          <article className="rd-order-card panel" key={order.id}>
            <div className="rd-card-head">
              <div><b>{order.id}</b><StatusBadge value={order.status} /></div>
              <span className="subtle">{order.slot}</span>
            </div>
            <div className="rd-order-customer">
              <span>{order.customer.charAt(0)}</span>
              <div><b>{order.customer}</b><small>{order.phone}</small></div>
              <a href={`tel:${order.phone}`} className="icon-btn" aria-label="Call customer"><Phone size={16} /></a>
            </div>
            <div className="rd-order-line"><MapPin size={15} /><span>{order.address}</span></div>
            <div className="rd-order-line"><PackageCheck size={15} /><span>{order.items}</span></div>
            <div className="rd-order-line"><Clock3 size={15} /><span>{money(order.total)} · {order.payment}</span></div>
            {order.note && <div className="rd-order-note">Kitchen note: {order.note}</div>}
            <div className="rd-card-actions">
              <a className="btn btn-sm btn-outline" href="https://maps.google.com" target="_blank" rel="noreferrer"><Navigation size={14} /> Navigate</a>
              <button className="btn btn-sm" onClick={() => complete(order)} disabled={order.status === 'Delivered'}>
                <CheckCircle2 size={14} /> {order.status === 'Delivered' ? 'Completed' : 'Confirm delivery'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
