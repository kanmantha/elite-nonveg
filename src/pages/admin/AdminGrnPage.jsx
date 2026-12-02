import { useState } from 'react';
import { PackageCheck, Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';

const BLANK = { poId: '', supplier: '', date: '', receivedBy: '', status: 'Received', product: '', ordered: 0, received: 0, rejected: 0 };

export default function AdminGrnPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);
  const canEdit = state.adminRole !== 'Growth';

  const save = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('You do not have permission for GRN');
    const id = editing.id || `GRN-${1000 + (state.grns?.length || 0) + 1}`;
    const grn = { id, poId: editing.poId, supplier: editing.supplier, date: editing.date, receivedBy: editing.receivedBy || state.adminRole, status: editing.status, items: [{ product: editing.product, ordered: Number(editing.ordered)||0, received: Number(editing.received)||0, rejected: Number(editing.rejected)||0 }] };
    dispatch({ type: 'UPSERT', collection: 'grns', item: grn });
    if (editing.status === 'Received' && editing.product) {
      const p = state.products.find((x) => x.name.toLowerCase() === editing.product.toLowerCase());
      if (p) {
        const qty = Math.max(0, Number(editing.received) - Number(editing.rejected));
        dispatch({ type: 'UPSERT', collection: 'products', item: { ...p, stock: p.stock + qty } });
        dispatch({ type: 'UPSERT', collection: 'inventoryLedger', item: { id: Date.now(), date: editing.date, product: p.name, type: 'GRN', qty, ref: id, by: editing.receivedBy || state.adminRole, balance: p.stock + qty } });
      }
    }
    notify(editing.id ? 'GRN updated' : 'GRN created and stock posted');
    setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Products & Stock</div><h1 className="ad-page-title">GRN / Receiving</h1><p className="muted">Receive purchase orders, inspect quantities, and post stock to ledger.</p></div>
        {canEdit && <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0, 10) })}><Plus size={15} /> New GRN</button>}
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap"><table className="table"><thead><tr><th>GRN</th><th>PO / Supplier</th><th>Date</th><th>Items</th><th>Status</th><th></th></tr></thead><tbody>
          {(state.grns || []).map((g) => (
            <tr key={g.id}>
              <td><b>{g.id}</b><div className="subtle">{g.receivedBy}</div></td>
              <td>{g.poId}<div className="subtle">{g.supplier}</div></td>
              <td>{g.date}</td>
              <td>{g.items.map((i) => `${i.product}: ${i.received}/${i.ordered} rec`).join(', ')}</td>
              <td><StatusBadge value={g.status} /></td>
              <td>{canEdit && <button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...g, ...g.items[0] })}>Edit</button>}</td>
            </tr>
          ))}
        </tbody></table></div>
      </section>
      <Modal open={!!editing} title={editing?.id ? `Edit ${editing.id}` : 'New GRN'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="grn-form" type="submit">Save</button></>}>
        {editing && <form id="grn-form" className="ad-form-grid" onSubmit={save}>
          <InputField label="PO ID" value={editing.poId} onChange={(e) => setEditing({ ...editing, poId: e.target.value })} />
          <SelectField label="Supplier" value={editing.supplier} onChange={(e) => setEditing({ ...editing, supplier: e.target.value })} options={['', ...state.suppliers.map((s) => s.name)]} />
          <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
          <InputField label="Received by" value={editing.receivedBy} onChange={(e) => setEditing({ ...editing, receivedBy: e.target.value })} />
          <SelectField label="Product" className="span-2" value={editing.product} onChange={(e) => setEditing({ ...editing, product: e.target.value })} options={['', ...state.products.map((p) => p.name)]} />
          <InputField label="Ordered qty" type="number" value={editing.ordered} onChange={(e) => setEditing({ ...editing, ordered: e.target.value })} />
          <InputField label="Received qty" type="number" value={editing.received} onChange={(e) => setEditing({ ...editing, received: e.target.value })} />
          <InputField label="Rejected qty" type="number" value={editing.rejected} onChange={(e) => setEditing({ ...editing, rejected: e.target.value })} />
          <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Draft', 'Received', 'Partial', 'Rejected']} />
        </form>}
      </Modal>
    </div>
  );
}
