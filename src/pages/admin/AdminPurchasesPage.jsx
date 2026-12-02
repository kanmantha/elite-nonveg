import { useState } from 'react';
import { Plus, Receipt } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money, todayLabel } from '../../utils/format';

const BLANK = { supplier: '', date: '', expected: '', items: '', total: 0, status: 'Ordered', paid: 0 };

export default function AdminPurchasesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);

  const save = (event) => {
    event.preventDefault();
    const id = editing.id || `PO-${1000 + state.purchaseOrders.length + 1}`;
    dispatch({ type: 'UPSERT', collection: 'purchaseOrders', item: { ...editing, id, total: Number(editing.total) || 0, paid: Number(editing.paid) || 0 } });
    notify(editing.id ? 'Purchase order updated' : 'Purchase order created');
    setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Procurement</div><h1 className="ad-page-title">Purchase orders</h1><p className="muted">Track inbound stock, supplier payments and receiving.</p></div>
        <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0, 10) })}><Plus size={15} /> New PO</button>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Open POs</span><strong>{state.purchaseOrders.filter((p) => p.status !== 'Received').length}</strong><span className="badge badge-amber">Pending</span></article>
        <article className="ad-stat-card"><span className="muted">PO value</span><strong>{money(state.purchaseOrders.reduce((s, p) => s + p.total, 0))}</strong><span className="badge">Total</span></article>
        <article className="ad-stat-card"><span className="muted">Paid</span><strong>{money(state.purchaseOrders.reduce((s, p) => s + p.paid, 0))}</strong><span className="badge badge-green">Settled</span></article>
        <article className="ad-stat-card"><span className="muted">Due</span><strong>{money(state.purchaseOrders.reduce((s, p) => s + (p.total - p.paid), 0))}</strong><span className="badge badge-red">Payable</span></article>
      </div>

      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>PO</th><th>Supplier</th><th>Items</th><th>Total</th><th>Paid</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.purchaseOrders.map((po) => (
                <tr key={po.id}>
                  <td><b>{po.id}</b><div className="subtle">{po.date}</div></td>
                  <td>{po.supplier}</td>
                  <td>{po.items}<div className="subtle">ETA {po.expected || '—'}</div></td>
                  <td>{money(po.total)}</td><td>{money(po.paid)}</td><td><StatusBadge value={po.status} /></td>
                  <td><button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...po })}><Receipt size={13} /> Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal open={!!editing} title={editing?.id ? `Edit ${editing.id}` : 'New purchase order'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="po-form" type="submit">Save</button></>}>
        {editing && (
          <form id="po-form" className="ad-form-grid" onSubmit={save}>
            <SelectField label="Supplier" value={editing.supplier} onChange={(e) => setEditing({ ...editing, supplier: e.target.value })} options={['Select supplier', ...state.suppliers.map((s) => s.name)]} />
            <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Draft', 'Ordered', 'Received', 'Cancelled']} />
            <InputField label="Order date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
            <InputField label="Expected date" type="date" value={editing.expected} onChange={(e) => setEditing({ ...editing, expected: e.target.value })} />
            <InputField label="Items" className="span-2" value={editing.items} onChange={(e) => setEditing({ ...editing, items: e.target.value })} placeholder="Chicken whole · 50 kg" />
            <InputField label="Total ₹" type="number" value={editing.total} onChange={(e) => setEditing({ ...editing, total: e.target.value })} />
            <InputField label="Paid ₹" type="number" value={editing.paid} onChange={(e) => setEditing({ ...editing, paid: e.target.value })} />
          </form>
        )}
      </Modal>
    </div>
  );
}
