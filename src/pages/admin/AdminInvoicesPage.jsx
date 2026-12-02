import { Download, FileText } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

export default function AdminInvoicesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();

  const markPaid = (inv) => {
    dispatch({ type: 'UPSERT', collection: 'invoices', item: { ...inv, status: 'Paid' } });
    notify(`${inv.id} marked paid`);
  };

  const exportInvoice = (inv) => {
    const blob = new Blob([JSON.stringify(inv, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${inv.id}.json`; a.click();
    URL.revokeObjectURL(url);
    notify(`${inv.id} exported`);
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Invoices & tax</h1><p className="muted">Order-linked invoices for accounting and GST-ready exports.</p></div>
      </div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Invoices</span><strong>{state.invoices.length}</strong><span className="badge">All</span></article>
        <article className="ad-stat-card"><span className="muted">Collected</span><strong>{money(state.invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.total, 0))}</strong><span className="badge badge-green">Paid</span></article>
        <article className="ad-stat-card"><span className="muted">Outstanding</span><strong>{money(state.invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.total, 0))}</strong><span className="badge badge-amber">Due</span></article>
        <article className="ad-stat-card"><span className="muted">Tax (demo)</span><strong>{money(state.invoices.reduce((s, i) => s + (i.tax || 0), 0))}</strong><span className="badge">GST placeholder</span></article>
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Invoice</th><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.invoices.map((inv) => (
                <tr key={inv.id}>
                  <td><div className="ad-person-cell"><span><FileText size={15} /></span><div><b>{inv.id}</b><small>Subtotal {money(inv.subtotal)}</small></div></div></td>
                  <td>{inv.orderId}</td><td>{inv.customer}</td><td>{inv.date}</td><td><b>{money(inv.total)}</b></td><td><StatusBadge value={inv.status} /></td>
                  <td><div className="ad-row-actions">
                    <button className="btn btn-sm btn-outline" onClick={() => exportInvoice(inv)}><Download size={13} /> Export</button>
                    {inv.status !== 'Paid' && <button className="btn btn-sm" onClick={() => markPaid(inv)}>Mark paid</button>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
