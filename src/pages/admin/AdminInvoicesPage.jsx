import { Download, FileText, Printer } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

function printInvoice(inv, settings) {
  const w = window.open('', '_blank', 'width=900,height=700');
  if (!w) return;
  const tax = inv.tax ?? Math.round((inv.subtotal * (inv.gstRate || 0)) / 100);
  w.document.write(`<!doctype html><html><head><title>${inv.id}</title><style>
    body{font-family:Arial,sans-serif;padding:32px;color:#222} .head{display:flex;justify-content:space-between;border-bottom:2px solid #83b735;padding-bottom:16px;margin-bottom:20px}
    h1{margin:0;color:#83b735;font-size:28px} table{width:100%;border-collapse:collapse;margin-top:20px} th,td{padding:10px;border-bottom:1px solid #ddd;text-align:left}
    .totals{max-width:320px;margin-left:auto;margin-top:20px} .totals div{display:flex;justify-content:space-between;padding:6px 0} .grand{font-size:20px;font-weight:700;border-top:2px solid #222;padding-top:10px}
    .muted{color:#666;font-size:13px} @media print{button{display:none}}
  </style></head><body>
    <div class="head"><div><h1>${settings.storeName || 'Elite Nonveg'}</h1><div class="muted">${settings.city || ''}<br/>GSTIN: ${settings.gstin || 'N/A'}<br/>FSSAI: ${settings.fssaiNumber || 'N/A'}</div></div>
    <div style="text-align:right"><h2 style="margin:0">TAX INVOICE</h2><div><b>${inv.id}</b></div><div class="muted">Date: ${inv.date}</div><div class="muted">Order: ${inv.orderId}</div></div></div>
    <div><b>Bill To:</b><br/>${inv.customer}</div>
    <table><thead><tr><th>Description</th><th>Subtotal</th><th>GST</th><th>Total</th></tr></thead>
    <tbody><tr><td>Order ${inv.orderId}</td><td>${money(inv.subtotal)}</td><td>${money(tax)} (${inv.gstRate || 0}%)</td><td>${money(inv.total)}</td></tr></tbody></table>
    <div class="totals"><div><span>Subtotal</span><b>${money(inv.subtotal)}</b></div><div><span>GST</span><b>${money(tax)}</b></div><div class="grand"><span>Total</span><span>${money(inv.total)}</span></div></div>
    <p class="muted" style="margin-top:32px">This is a computer-generated demo invoice. Status: ${inv.status}</p>
    <button onclick="window.print()" style="padding:10px 18px;background:#83b735;color:#fff;border:0;border-radius:4px;cursor:pointer">Print / Save PDF</button>
  </body></html>`);
  w.document.close();
}

export default function AdminInvoicesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const canEdit = state.adminRole !== 'Growth';

  const markPaid = (inv) => { dispatch({ type: 'UPSERT', collection: 'invoices', item: { ...inv, status: 'Paid' } }); notify(`${inv.id} marked paid`); };
  const exportInvoice = (inv) => {
    const blob = new Blob([JSON.stringify(inv, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${inv.id}.json`; a.click(); URL.revokeObjectURL(a.href); notify(`${inv.id} exported`);
  };

  return (
    <div>
      <div className="ad-page-head"><div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Invoices & Tax</h1><p className="muted">GST-ready invoices with print/PDF export.</p></div></div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Invoices</span><strong>{state.invoices.length}</strong><span className="badge">All</span></article>
        <article className="ad-stat-card"><span className="muted">Collected</span><strong>{money(state.invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.total, 0))}</strong><span className="badge badge-green">Paid</span></article>
        <article className="ad-stat-card"><span className="muted">Outstanding</span><strong>{money(state.invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.total, 0))}</strong><span className="badge badge-amber">Due</span></article>
        <article className="ad-stat-card"><span className="muted">Tax</span><strong>{money(state.invoices.reduce((s, i) => s + (i.tax || 0), 0))}</strong><span className="badge">GST</span></article>
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap"><table className="table"><thead><tr><th>Invoice</th><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {state.invoices.map((inv) => (
            <tr key={inv.id}>
              <td><div className="ad-person-cell"><span><FileText size={15} /></span><div><b>{inv.id}</b><small>Subtotal {money(inv.subtotal)} · GST {inv.gstRate || 0}%</small></div></div></td>
              <td>{inv.orderId}</td><td>{inv.customer}</td><td>{inv.date}</td><td><b>{money(inv.total)}</b></td><td><StatusBadge value={inv.status} /></td>
              <td><div className="ad-row-actions">
                <button className="btn btn-sm btn-outline" onClick={() => printInvoice(inv, state.settings)}><Printer size={13} /> Print</button>
                <button className="btn btn-sm btn-outline" onClick={() => exportInvoice(inv)}><Download size={13} /></button>
                {canEdit && inv.status !== 'Paid' && <button className="btn btn-sm" onClick={() => markPaid(inv)}>Mark paid</button>}
              </div></td>
            </tr>
          ))}
        </tbody></table></div>
      </section>
    </div>
  );
}
