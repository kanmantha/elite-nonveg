import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const BLANK = { invoiceId: '', orderId: '', customer: '', date: '', amount: 0, reason: '', status: 'Issued' };

export default function AdminCreditNotesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);
  const rows = state.creditNotes || [];
  const canEdit = state.adminRole !== 'Growth';

  const save = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('No permission');
    const item = { ...editing, id: editing.id || `CN-${1000 + rows.length + 1}`, amount: Number(editing.amount) || 0 };
    dispatch({ type: 'UPSERT', collection: 'creditNotes', item, auditDetail: `Credit note ${item.id} saved` });
    notify('Credit note saved'); setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head"><div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Credit Notes</h1><p className="muted">Issue credits against invoices for returns, cancellations or adjustments.</p></div>{canEdit && <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0,10) })}><Plus size={15} /> New credit note</button>}</div>
      <section className="panel ad-panel"><div className="table-wrap"><table className="table"><thead><tr><th>Credit Note</th><th>Invoice/Order</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
        {rows.map((r) => <tr key={r.id}><td><b>{r.id}</b><div className="subtle">{r.reason}</div></td><td>{r.invoiceId}<div className="subtle">{r.orderId}</div></td><td>{r.customer}</td><td>{r.date}</td><td>{money(r.amount)}</td><td><StatusBadge value={r.status} /></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...r })}>Edit</button>}</td></tr>)}
      </tbody></table></div></section>
      <Modal open={!!editing} title={editing?.id ? 'Edit credit note' : 'New credit note'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="cn-form" type="submit">Save</button></>}>
        {editing && <form id="cn-form" className="ad-form-grid" onSubmit={save}>
          <SelectField label="Invoice" value={editing.invoiceId} onChange={(e) => { const inv = state.invoices.find(i=>i.id===e.target.value); setEditing({ ...editing, invoiceId: e.target.value, orderId: inv?.orderId||editing.orderId, customer: inv?.customer||editing.customer }); }} options={['', ...state.invoices.map((i) => i.id)]} />
          <InputField label="Order ID" value={editing.orderId} onChange={(e) => setEditing({ ...editing, orderId: e.target.value })} />
          <InputField label="Customer" value={editing.customer} onChange={(e) => setEditing({ ...editing, customer: e.target.value })} />
          <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
          <InputField label="Amount" type="number" value={editing.amount} onChange={(e) => setEditing({ ...editing, amount: e.target.value })} />
          <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Draft','Issued','Applied','Voided']} />
          <InputField label="Reason" className="span-2" value={editing.reason} onChange={(e) => setEditing({ ...editing, reason: e.target.value })} />
        </form>}
      </Modal>
    </div>
  );
}
