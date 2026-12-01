import { Download, TrendingUp } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { money } from '../../utils/format';

const SERIES = [
  { label: 'Chicken', value: 42, color: 'red' },
  { label: 'Mutton', value: 27, color: 'dark' },
  { label: 'Fish & seafood', value: 21, color: 'blue' },
  { label: 'Pickles & RTC', value: 10, color: 'green' },
];

const MONTHS = [
  { label: 'Jul', value: 48 }, { label: 'Aug', value: 56 }, { label: 'Sep', value: 51 },
  { label: 'Oct', value: 73 }, { label: 'Nov', value: 86 }, { label: 'Dec', value: 94 },
];

export default function AdminAnalyticsPage() {
  const { state } = useStore();
  const notify = useToast();
  const revenue = state.orders.reduce((sum, order) => sum + order.total, 0);

  const exportReport = (name, rows) => {
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${name}-elite-nonveg.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    notify(`${name} report downloaded`);
  };

  return (
    <div className="ad-analytics-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Insights</div>
          <h1 className="ad-page-title">Analytics & reports</h1>
          <p className="muted">Understand demand, fulfilment and repeat purchase patterns.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => exportReport('sales', state.orders)}><Download size={15} /> Export sales</button>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Gross revenue</span><strong>{money(revenue)}</strong><span className="badge badge-green">+12.4% MoM</span></article>
        <article className="ad-stat-card"><span className="muted">Avg order value</span><strong>{money(Math.round(revenue / Math.max(1, state.orders.length)))}</strong><span className="badge">Stable</span></article>
        <article className="ad-stat-card"><span className="muted">Repeat rate</span><strong>38%</strong><span className="badge badge-green">+4.2%</span></article>
        <article className="ad-stat-card"><span className="muted">Pre-book share</span><strong>24%</strong><span className="badge badge-amber">Seasonal</span></article>
      </div>

      <div className="ad-dash-grid">
        <section className="panel ad-panel">
          <h3 className="panel-title">Revenue trend</h3>
          <div className="ad-line-chart">
            {MONTHS.map((month) => (
              <div className="ad-line-col" key={month.label}>
                <div className="ad-chart-bar" style={{ height: `${month.value}%` }}><span>{month.value}</span></div>
                <small>{month.label}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="panel ad-panel">
          <h3 className="panel-title">Category mix</h3>
          <div className="ad-mix-list">
            {SERIES.map((item) => (
              <div className="ad-mix-row" key={item.label}>
                <div className="row-between"><b>{item.label}</b><span>{item.value}%</span></div>
                <div className="ad-progress-track"><span className={item.color} style={{ width: `${item.value * 2}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="ad-two-col" style={{ marginTop: 20 }}>
        <section className="panel ad-panel">
          <h3 className="panel-title">Available reports</h3>
          <div className="ad-report-list">
            {[
              ['Daily sales summary', state.orders],
              ['Product performance', state.products],
              ['Customer lifetime value', state.customers],
              ['Delivery zone performance', state.pincodes],
            ].map(([label, rows]) => (
              <div className="ad-report-row" key={label}>
                <span><TrendingUp size={15} /> {label}</span>
                <button className="btn btn-sm btn-outline" onClick={() => exportReport(label.toLowerCase().replace(/\s+/g, '-'), rows)}><Download size={13} /> Export</button>
              </div>
            ))}
          </div>
        </section>
        <section className="panel ad-panel">
          <h3 className="panel-title">Operational notes</h3>
          <ul className="sf-check-list">
            <li><TrendingUp size={15} /> Weekend biryani demand peaks between 11 AM – 2 PM.</li>
            <li><TrendingUp size={15} /> Fish pre-bookings convert best with a morning slot reminder.</li>
            <li><TrendingUp size={15} /> {state.products.filter((product) => product.stock <= product.lowThreshold).length} items need restock attention.</li>
          </ul>
          <div className="subtle" style={{ marginTop: 12 }}>Metrics are seeded for this prototype and update with demo orders.</div>
        </section>
      </div>
    </div>
  );
}
