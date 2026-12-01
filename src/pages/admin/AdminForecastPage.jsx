import { CalendarDays, PackageCheck, Sparkles, TrendingUp } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { money } from '../../utils/format';

export default function AdminForecastPage() {
  const { state } = useStore();
  const notify = useToast();
  const lowStock = state.products.filter((product) => product.stock <= product.lowThreshold);

  return (
    <div className="ad-forecast-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Future enhancement preview</div>
          <h1 className="ad-page-title">AI demand forecast</h1>
          <p className="muted">Rule-based demo signals for prep planning. Real prediction needs order history from a backend.</p>
        </div>
        <button className="btn" onClick={() => notify('Forecast refreshed from current demo data')}><Sparkles size={15} /> Refresh forecast</button>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Forecast horizon</span><strong>7 days</strong><span className="badge">Rolling</span></article>
        <article className="ad-stat-card"><span className="muted">Expected orders</span><strong>{state.orders.length * 18}</strong><span className="badge badge-green">+12% trend</span></article>
        <article className="ad-stat-card"><span className="muted">Prep alerts</span><strong>{state.demandForecast.length}</strong><span className="badge badge-amber">Review daily</span></article>
        <article className="ad-stat-card"><span className="muted">Restock candidates</span><strong>{lowStock.length}</strong><span className="badge badge-red">Action needed</span></article>
      </div>

      <section className="panel ad-panel">
        <h3 className="panel-title"><TrendingUp size={16} /> Category demand signals</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Category</th><th>Demand</th><th>Expected units</th><th>Confidence</th><th>Planning note</th></tr></thead>
            <tbody>
              {state.demandForecast.map((row) => (
                <tr key={row.id}>
                  <td><b>{row.category}</b></td>
                  <td><span className={`badge ${row.demand === 'High' ? 'badge-red' : row.demand === 'Rising' ? 'badge-amber' : ''}`}>{row.demand}</span></td>
                  <td>{row.expected}</td>
                  <td>{row.confidence}%</td>
                  <td className="subtle">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="ad-two-col" style={{ marginTop: 20 }}>
        <section className="panel ad-panel">
          <h3 className="panel-title"><PackageCheck size={16} /> Prep recommendations</h3>
          <div className="ad-report-list" style={{ marginTop: 14 }}>
            {state.demandForecast.slice(0, 4).map((row) => (
              <div className="ad-report-row" key={row.id}>
                <span>{row.suggested}</span>
                <b>{money(row.expected * 35)}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="panel ad-panel">
          <h3 className="panel-title"><CalendarDays size={16} /> Weekly rhythm</h3>
          <ul className="sf-check-list">
            <li><Sparkles size={16} /> Friday–Sunday: keep extra biryani cuts and prawns</li>
            <li><Sparkles size={16} /> Monday: fish pre-book reminder for morning slots</li>
            <li><Sparkles size={16} /> Rainy days: add 10% delivery time buffer</li>
            <li><Sparkles size={16} /> Festival weeks: raise pickle bundle stock</li>
          </ul>
          <div className="subtle" style={{ marginTop: 12 }}>Replace these rules with a trained model once real order volume is available.</div>
        </section>
      </div>
    </div>
  );
}
