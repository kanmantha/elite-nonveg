import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const BLANK = { supplier: '', poId: '', date: '', reason: '', amount: 0, status: 'Requested', items: '' };

export default function AdminPurchaseReturnsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);
  const rows = state.purchaseReturns || [];
  const canEdit = state.adminRole !== 'Growth';

  const save = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('No permission');
    const item = { ...editing, id: editing.id || `PR-${1000 + rows.length + 1}`, amount: Number(editing.amount) || 0 };
    dispatch({ type: 'UPSERT', collection: 'purchaseReturns', item, auditDetail: `Purchase return ${item.id} saved` });
    notify('Purchase return saved'); setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head"><div><div className="eyebrow">Products & Stock</div><h1 className="ad-page-title">Purchase Returns</h1><p className="muted">Return damaged/incorrect goods to suppliers and track credit.</p></div>{canEdit && <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0,10) })}><Plus size={15} /> New return</button>}</div>
      <section className="panel ad-panel"><div className="table-wrap"><table className="table"><thead><tr><th>Return</th><th>Supplier/PO</th><th>Date</th><th>Items</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
        {rows.map((r) => <tr key={r.id}><td><b>{r.id}</b><div className="subtle">{r.reason}</div></td><td>{r.supplier}<div className="subtle">{r.poId}</div></td><td>{r.date}</td><td>{r.items}</td><td>{money(r.amount)}</td><td><StatusBadge value={r.status} /></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...r })}>Edit</button>}</td></tr>)}
      </tbody></table></div></section>
      <Modal open={!!editing} title={editing?.id ? 'Edit return' : 'New purchase return'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="pr-form" type="submit">Save</button></>}>
        {editing && <form id="pr-form" className="ad-form-grid" onSubmit={save}>
          <SelectField label="Supplier" value={editing.supplier} onChange={(e) => setEditing({ ...editing, supplier: e.target.value })} options={['', ...state.suppliers.map((s) => s.name)]} />
          <SelectField label="PO" value={editing.poId} onChange={(e) => setEditing({ ...editing, poId: e.target.value })} options={['', ...state.purchaseOrders.map((p) => p.id)]} />
          <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
          <InputField label="Amount" type="number" value={editing.amount} onChange={(e) => setEditing({ ...editing, amount: e.target.value })} />
          <InputField label="Items" className="span-2" value={editing.items} onChange={(e) => setEditing({ ...editing, items: e.target.value })} />
          <InputField label="Reason" className="span-2" value={editing.reason} onChange={(e) => setEditing({ ...editing, reason: e.target.value })} />
          <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Requested','Approved','Returned','Credited','Rejected']} />
        </form>}
      </Modal>
    </div>
  );
}
