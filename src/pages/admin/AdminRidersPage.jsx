import { Bike, CheckCircle2, MapPin, Phone, Star } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

export default function AdminRidersPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();

  const update = (rider, patch, message) => {
    dispatch({ type: 'UPSERT', collection: 'riders', item: { ...rider, ...patch } });
    notify(message);
  };

  return (
    <div className="ad-riders-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Delivery operations</div>
          <h1 className="ad-page-title">Riders & KYC</h1>
          <p className="muted">Applications from “Rider Join Us” appear here with pending KYC.</p>
        </div>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Total riders</span><strong>{state.riders.length}</strong><span className="badge">All cities</span></article>
        <article className="ad-stat-card"><span className="muted">On shift</span><strong>{state.riders.filter((rider) => rider.status === 'On shift').length}</strong><span className="badge badge-green">Active</span></article>
        <article className="ad-stat-card"><span className="muted">KYC pending</span><strong>{state.riders.filter((rider) => rider.kyc === 'Pending').length}</strong><span className="badge badge-amber">Verify</span></article>
        <article className="ad-stat-card"><span className="muted">Avg rating</span><strong>{(state.riders.reduce((sum, rider) => sum + rider.rating, 0) / Math.max(1, state.riders.length)).toFixed(1)}</strong><span className="badge badge-green"><Star size={12} /> Quality</span></article>
      </div>

      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Rider</th><th>Vehicle</th><th>City</th><th>Shift</th><th>KYC</th><th>Orders</th><th>Rating</th><th>Action</th></tr></thead>
            <tbody>
              {state.riders.map((rider) => (
                <tr key={rider.id}>
                  <td>
                    <div className="ad-person-cell">
                      <span><Bike size={15} /></span>
                      <div><b>{rider.name}</b><small><Phone size={10} /> {rider.phone}</small></div>
                    </div>
                  </td>
                  <td>{rider.vehicle}</td>
                  <td><span className="badge"><MapPin size={12} /> {rider.city}</span></td>
                  <td><StatusBadge value={rider.status} /></td>
                  <td><StatusBadge value={rider.kyc} /></td>
                  <td>{rider.orders}</td>
                  <td><b>{rider.rating}</b></td>
                  <td>
                    <div className="ad-row-actions">
                      {rider.kyc === 'Pending' && (
                        <button className="btn btn-sm" onClick={() => update(rider, { kyc: 'Verified' }, `${rider.name}'s KYC verified`)}>
                          <CheckCircle2 size={13} /> Verify KYC
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => update(rider, { status: rider.status === 'On shift' ? 'Off shift' : 'On shift' }, `${rider.name} shift updated`)}
                      >
                        {rider.status === 'On shift' ? 'End shift' : 'Start shift'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="ad-two-col" style={{ marginTop: 20 }}>
        <section className="panel ad-panel">
          <h3 className="panel-title">Onboarding checklist</h3>
          <ul className="sf-check-list">
            <li><CheckCircle2 size={16} /> City and serviceable pincode confirmed</li>
            <li><CheckCircle2 size={16} /> Bike / scooter details captured</li>
            <li><CheckCircle2 size={16} /> Government ID and address proof collected</li>
            <li><CheckCircle2 size={16} /> Cold-chain handling training completed</li>
          </ul>
        </section>
        <section className="panel ad-panel">
          <h3 className="panel-title">Payout preview</h3>
          <div className="ad-report-list" style={{ marginTop: 14 }}>
            {state.riders.slice(0, 3).map((rider) => (
              <div className="ad-report-row" key={rider.id}>
                <span>{rider.name} · {rider.orders} deliveries</span>
                <b>{money(rider.orders * 180)}</b>
              </div>
            ))}
          </div>
          <div className="subtle" style={{ marginTop: 12 }}>Estimates only. Real payouts need attendance and COD reconciliation.</div>
        </section>
      </div>
    </div>
  );
}
