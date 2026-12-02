import { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';

export default function AdminStockLedgerPage() {
  const { state } = useStore();
  const notify = useToast();
  const [q, setQ] = useState('');
  const rows = useMemo(() => {
    const text = q.toLowerCase();
    return [...(state.inventoryLedger || [])].reverse().filter((r) => !q || `${r.product} ${r.type} ${r.ref} ${r.by}`.toLowerCase().includes(text));
  }, [state.inventoryLedger, q]);

  const exportCsv = () => {
    const header = 'date,product,type,qty,ref,by,balance\n';
    const body = rows.map((r) => [r.date, r.product, r.type, r.qty, r.ref, r.by, r.balance ?? ''].join(',')).join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'stock-ledger.csv'; a.click(); URL.revokeObjectURL(a.href);
    notify('Stock ledger exported');
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Products & Stock</div><h1 className="ad-page-title">Stock Ledger</h1><p className="muted">Every stock movement from sales, purchases and GRN receipts.</p></div>
        <button className="btn btn-outline btn-sm" onClick={exportCsv}><Download size={14} /> Export CSV</button>
      </div>
      <div className="ad-toolbar"><label className="ad-search"><Search size={15} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search product, ref, type" /></label></div>
      <section className="panel ad-panel">
        <div className="table-wrap"><table className="table"><thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Qty</th><th>Ref</th><th>By</th><th>Balance</th></tr></thead><tbody>
          {rows.map((r) => <tr key={r.id}><td>{r.date}</td><td><b>{r.product}</b></td><td><span className={`badge ${r.qty < 0 ? 'badge-red' : 'badge-green'}`}>{r.type}</span></td><td style={{ color: r.qty < 0 ? '#c62828' : '#2e7d32', fontWeight: 700 }}>{r.qty > 0 ? `+${r.qty}` : r.qty}</td><td>{r.ref}</td><td>{r.by}</td><td>{r.balance ?? '—'}</td></tr>)}
          {rows.length === 0 && <tr><td colSpan="7" className="subtle">No ledger entries.</td></tr>}
        </tbody></table></div>
      </section>
    </div>
  );
}
