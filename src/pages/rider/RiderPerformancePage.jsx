import { Award, Clock3, PackageCheck, Star, TrendingUp } from 'lucide-react';
import { useStore } from '../../app/StoreContext';

const DAYS = [
  { label: 'Mon', orders: 7 }, { label: 'Tue', orders: 9 }, { label: 'Wed', orders: 6 },
  { label: 'Thu', orders: 11 }, { label: 'Fri', orders: 10 }, { label: 'Sat', orders: 14 }, { label: 'Sun', orders: 12 },
];

export default function RiderPerformancePage() {
  const { state } = useStore();
  const rider = state.riders.find((item) => item.name === state.activeRider) || state.riders[0];
  const max = Math.max(...DAYS.map((day) => day.orders));

  return (
    <div className="rd-page">
      <div className="rd-page-head">
        <div>
          <div className="eyebrow">Your dashboard</div>
          <h1 className="rd-title">Performance</h1>
          <p className="muted">Demo metrics for {rider.name} · {rider.vehicle}</p>
        </div>
        <span className="badge badge-green"><Star size={13} /> {rider.rating} rating</span>
      </div>

      <div className="rd-stat-grid">
        <article className="rd-stat"><span><PackageCheck size={18} /></span><strong>{rider.orders}</strong><small>Deliveries this month</small></article>
        <article className="rd-stat"><span><Clock3 size={18} /></span><strong>94%</strong><small>On-time rate</small></article>
        <article className="rd-stat"><span><Star size={18} /></span><strong>{rider.rating}</strong><small>Customer rating</small></article>
        <article className="rd-stat"><span><TrendingUp size={18} /></span><strong>₹2,480</strong><small>Estimated earnings</small></article>
      </div>

      <div className="rd-two-col">
        <section className="panel rd-panel">
          <h3 className="panel-title">Weekly deliveries</h3>
          <div className="rd-bar-chart">
            {DAYS.map((day) => (
              <div key={day.label} className="rd-bar-col">
                <div className="rd-bar" style={{ height: `${(day.orders / max) * 100}%` }}><span>{day.orders}</span></div>
                <small>{day.label}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="panel rd-panel">
          <h3 className="panel-title">Quality signals</h3>
          <div className="rd-quality-list">
            {[
              ['Cold-chain handling', 98, 'green'],
              ['Delivery confirmation', 96, 'green'],
              ['Customer politeness', 92, 'green'],
              ['Route efficiency', 81, 'amber'],
            ].map(([label, value, tone]) => (
              <div key={label}>
                <div className="row-between"><b>{label}</b><span>{value}%</span></div>
                <div className="ad-progress-track"><span className={tone} style={{ width: `${value}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="rd-award"><Award size={18} /><div><b>Freshness Champion</b><small>3 weeks in a row</small></div></div>
        </section>
      </div>
    </div>
  );
}
