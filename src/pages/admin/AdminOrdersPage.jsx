import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Fish, Printer, Search, Truck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import EmptyState from '../../components/ui/EmptyState';
import { ORDER_STATUSES } from '../../data/seed';
import { money } from '../../utils/format';

export default function AdminOrdersPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const view = params.get('view') || 'board';

  const orders = useMemo(() => state.orders.filter((order) => {
    const text = `${order.id} ${order.customer} ${order.phone} ${order.items}`.toLowerCase();
    return !search || text.includes(search.toLowerCase());
  }), [state.orders, search]);

  const prebookOrders = orders.filter((order) => /fish|prawn|seer|crab|squid|rohu/i.test(order.items));
  const visibleOrders = view === 'prebook' ? prebookOrders : orders;

  const setStatus = (id, status) => {
    dispatch({ type: 'UPDATE_ORDER', id, patch: { status } });
    notify(`${id} moved to ${status}`);
  };

  return (
    <div className="ad-orders-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Fulfilment</div>
          <h1 className="ad-page-title">{view === 'pos' ? 'POS & label print' : view === 'prebook' ? 'Fish pre-bookings' : 'Order board'}</h1>
          <p className="muted">Move orders through each stage, assign riders and print kitchen labels.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => window.print()}><Printer size={15} /> Print view</button>
      </div>

      <div className="ad-tabs">
        {[
          ['board', 'Order board'],
          ['pos', 'POS & labels'],
          ['prebook', 'Fish pre-bookings'],
        ].map(([key, label]) => (
          <button key={key} className={view === key ? 'active' : ''} onClick={() => setParams(key === 'board' ? {} : { view: key })}>
            {label}
          </button>
        ))}
      </div>

      <div className="ad-toolbar">
        <label className="ad-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order, customer or item" /></label>
        <span className="badge">{visibleOrders.length} orders</span>
      </div>

      {view === 'pos' ? (
        <div className="ad-pos-grid">
          {visibleOrders.slice(0, 6).map((order) => (
            <article className="ad-label-card" key={order.id}>
              <div className="ad-label-head"><b>ELITE NONVEG</b><span>{order.id}</span></div>
              <div className="ad-label-qr" aria-hidden="true">{order.id.slice(-4)}</div>
              <div className="ad-label-row"><span>Customer</span><b>{order.customer}</b></div>
              <div className="ad-label-row"><span>Slot</span><b>{order.slot}</b></div>
              <div className="ad-label-row"><span>Items</span><b>{order.items}</b></div>
              {order.note && <div className="ad-label-note">Cut note: {order.note}</div>}
              <div className="ad-label-foot">{money(order.total)} · {order.payment}</div>
            </article>
          ))}
        </div>
      ) : (
        <div className="ad-order-columns">
          {ORDER_STATUSES.filter((status) => status !== 'Cancelled').map((status) => {
            const columnOrders = visibleOrders.filter((order) => order.status === status);
            return (
              <section className="ad-order-column" key={status}>
                <header>
                  <StatusBadge value={status} dot />
                  <span>{columnOrders.length}</span>
                </header>
                <div className="ad-order-column-body">
                  {columnOrders.length === 0 && <div className="ad-column-empty">No orders</div>}
                  {columnOrders.map((order) => (
                    <article className="ad-order-card" key={order.id}>
                      <div className="row-between">
                        <b>{order.id}</b>
                        <span className="subtle">{order.channel}</span>
                      </div>
                      <strong>{order.customer}</strong>
                      <p className="subtle">{order.items}</p>
                      <div className="ad-order-meta">
                        <span>{order.slot}</span>
                        <b>{money(order.total)}</b>
                      </div>
                      {order.note && <div className="ad-order-note">{order.note}</div>}
                      <select
                        className="select"
                        value={order.status}
                        onChange={(event) => setStatus(order.id, event.target.value)}
                        aria-label={`Update status for ${order.id}`}
                      >
                        {ORDER_STATUSES.map((option) => <option key={option}>{option}</option>)}
                      </select>
                      <label className="ad-rider-assign">
                        <Truck size={14} />
                        <select
                          className="select"
                          value={order.rider}
                          onChange={(event) => dispatch({ type: 'ASSIGN_RIDER', id: order.id, rider: event.target.value })}
                          aria-label={`Assign rider for ${order.id}`}
                        >
                          <option value="">Assign rider</option>
                          {state.riders.map((rider) => <option key={rider.id}>{rider.name}</option>)}
                        </select>
                      </label>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {view === 'prebook' && (
        <section className="panel ad-panel" style={{ marginTop: 20 }}>
          <h3 className="panel-title"><Fish size={16} /> Pre-book catalogue</h3>
          <p className="muted" style={{ marginBottom: 14 }}>Cutoff time {state.settings.fishCutoff}. These products appear in next-day slots only.</p>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Cutting styles</th><th>Status</th></tr></thead>
              <tbody>
                {state.products.filter((product) => product.prebook).map((product) => (
                  <tr key={product.id}>
                    <td><b>{product.name}</b></td>
                    <td>{product.sku}</td>
                    <td>{product.stock}</td>
                    <td>{product.cutting.map((cut) => cut.name).join(', ')}</td>
                    <td><StatusBadge value={product.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {visibleOrders.length === 0 && view !== 'pos' && (
        <EmptyState title="No matching orders" description="Try a different search or stage filter." />
      )}
      <div className="ad-print-note">Print view shows the first six orders as compact kitchen labels.</div>
      <div className="ad-footer-link"><Link to="/rider">Open rider module →</Link></div>
    </div>
  );
}
