import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const BLANK = { supplier: '', poId: '', date: '', amount: 0, mode: 'Bank', ref: '', status: 'Paid' };

export default function AdminSupplierPaymentsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);
  const canEdit = state.adminRole !== 'Growth';
  const rows = state.supplierPayments || [];

  const save = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('No permission');
    const item = { ...editing, id: editing.id || `PAY-${1000 + rows.length + 1}`, amount: Number(editing.amount) || 0 };
    dispatch({ type: 'UPSERT', collection: 'supplierPayments', item });
    if (item.poId) {
      const po = (state.purchaseOrders || []).find((p) => p.id === item.poId);
      if (po) dispatch({ type: 'UPSERT', collection: 'purchaseOrders', item: { ...po, paid: (Number(po.paid)||0) + (editing.id ? 0 : item.amount) } });
    }
    notify('Supplier payment saved');
    setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Supplier Payments</h1><p className="muted">Track payments to vendors against purchase orders.</p></div>
        {canEdit && <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0, 10) })}><Plus size={15} /> Add payment</button>}
      </div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Total paid</span><strong>{money(rows.reduce((s, r) => s + (r.amount || 0), 0))}</strong></article>
        <article className="ad-stat-card"><span className="muted">Payments</span><strong>{rows.length}</strong></article>
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap"><table className="table"><thead><tr><th>Payment</th><th>Supplier</th><th>PO</th><th>Date</th><th>Mode</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
          {rows.map((r) => <tr key={r.id}><td><b>{r.id}</b><div className="subtle">{r.ref}</div></td><td>{r.supplier}</td><td>{r.poId || '—'}</td><td>{r.date}</td><td>{r.mode}</td><td><b>{money(r.amount)}</b></td><td><StatusBadge value={r.status} /></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...r })}>Edit</button>}</td></tr>)}
        </tbody></table></div>
      </section>
      <Modal open={!!editing} title={editing?.id ? 'Edit payment' : 'Add supplier payment'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="pay-form" type="submit">Save</button></>}>
        {editing && <form id="pay-form" className="ad-form-grid" onSubmit={save}>
          <SelectField label="Supplier" value={editing.supplier} onChange={(e) => setEditing({ ...editing, supplier: e.target.value })} options={['', ...state.suppliers.map((s) => s.name)]} />
          <SelectField label="PO" value={editing.poId} onChange={(e) => setEditing({ ...editing, poId: e.target.value })} options={['', ...state.purchaseOrders.map((p) => p.id)]} />
          <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
          <InputField label="Amount" type="number" value={editing.amount} onChange={(e) => setEditing({ ...editing, amount: e.target.value })} />
          <SelectField label="Mode" value={editing.mode} onChange={(e) => setEditing({ ...editing, mode: e.target.value })} options={['Bank','UPI','Cash','Card','Cheque']} />
          <InputField label="Reference" value={editing.ref} onChange={(e) => setEditing({ ...editing, ref: e.target.value })} />
          <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Paid','Pending','Failed']} />
        </form>}
      </Modal>
    </div>
  );
}
