import { Download, TrendingUp } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { money } from '../../utils/format';

export default function AdminAnalyticsPage() {
  const { state } = useStore();
  const notify = useToast();
  const revenue = state.orders.reduce((s, o) => s + o.total, 0);
  const expenses = (state.expenses || []).reduce((s, e) => s + e.amount, 0);
  const supplierPaid = (state.supplierPayments || []).reduce((s, p) => s + (p.amount || 0), 0);
  const profit = revenue - expenses - supplierPaid;

  const exportReport = (name, rows) => {
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${name}.json`; a.click(); URL.revokeObjectURL(a.href); notify(`${name} exported`);
  };

  return (
    <div>
      <div className="ad-page-head"><div><div className="eyebrow">Insights</div><h1 className="ad-page-title">Analytics & Reports</h1><p className="muted">Sales, expenses, supplier payments and profit snapshot.</p></div></div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Revenue</span><strong>{money(revenue)}</strong><span className="badge badge-green">Orders</span></article>
        <article className="ad-stat-card"><span className="muted">Expenses</span><strong>{money(expenses)}</strong><span className="badge badge-amber">Ops</span></article>
        <article className="ad-stat-card"><span className="muted">Supplier paid</span><strong>{money(supplierPaid)}</strong><span className="badge">Procurement</span></article>
        <article className="ad-stat-card"><span className="muted">Net (demo)</span><strong style={{ color: profit >= 0 ? '#2e7d32' : '#c62828' }}>{money(profit)}</strong><span className={`badge ${profit >= 0 ? 'badge-green' : 'badge-red'}`}>{profit >= 0 ? 'Profit' : 'Loss'}</span></article>
      </div>
      <section className="panel ad-panel">
        <h3 className="panel-title">Exports</h3>
        <div className="ad-report-list">
          {[['Sales/orders', state.orders], ['Expenses', state.expenses], ['Invoices', state.invoices], ['Supplier payments', state.supplierPayments || []], ['Stock ledger', state.inventoryLedger || []], ['GRNs', state.grns || []]].map(([label, rows]) => (
            <div className="ad-report-row" key={label}><span><TrendingUp size={15} /> {label}</span><button className="btn btn-sm btn-outline" onClick={() => exportReport(label.toLowerCase().replace(/[^a-z]+/g,'-'), rows)}><Download size={13} /> Export</button></div>
          ))}
        </div>
      </section>
    </div>
  );
}
