import { useState } from 'react';
import { Building2, Pencil, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';

const BLANK = { name: '', contact: '', phone: '', category: 'Chicken', gst: '', terms: 'Net 7', status: 'Active' };

export default function AdminVendorsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);

  const save = (event) => {
    event.preventDefault();
    dispatch({ type: 'UPSERT', collection: 'suppliers', item: { ...editing, id: editing.id || Date.now() } });
    notify(editing.id ? 'Supplier updated' : 'Supplier added');
    setEditing(null);
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Procurement</div><h1 className="ad-page-title">Suppliers & vendors</h1><p className="muted">Manage source farms, fisheries and packaging vendors.</p></div>
        <button className="btn" onClick={() => setEditing({ ...BLANK })}><Plus size={15} /> Add supplier</button>
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Supplier</th><th>Category</th><th>GST</th><th>Terms</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.suppliers.map((s) => (
                <tr key={s.id}>
                  <td><div className="ad-person-cell"><span><Building2 size={15} /></span><div><b>{s.name}</b><small>{s.contact} · {s.phone}</small></div></div></td>
                  <td>{s.category}</td><td>{s.gst || '—'}</td><td>{s.terms}</td><td><StatusBadge value={s.status} /></td>
                  <td><div className="ad-row-actions">
                    <button className="icon-btn" onClick={() => setEditing({ ...s })}><Pencil size={14} /></button>
                    <button className="icon-btn danger" onClick={() => { if (window.confirm(`Delete ${s.name}?`)) { dispatch({ type: 'DELETE', collection: 'suppliers', id: s.id }); notify('Supplier removed'); } }}><Trash2 size={14} /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal open={!!editing} title={editing?.id ? 'Edit supplier' : 'Add supplier'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="supplier-form" type="submit">Save</button></>}>
        {editing && (
          <form id="supplier-form" className="ad-form-grid" onSubmit={save}>
            <InputField label="Supplier name" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            <InputField label="Contact person" value={editing.contact} onChange={(e) => setEditing({ ...editing, contact: e.target.value })} />
            <InputField label="Phone" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} />
            <SelectField label="Category" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} options={['Chicken', 'Mutton', 'Fish', 'Sea Food', 'Prawns', 'Crabs', 'Eggs', 'Packaging', 'Other']} />
            <InputField label="GSTIN" value={editing.gst} onChange={(e) => setEditing({ ...editing, gst: e.target.value })} />
            <SelectField label="Payment terms" value={editing.terms} onChange={(e) => setEditing({ ...editing, terms: e.target.value })} options={['COD', 'Net 3', 'Net 7', 'Net 15', 'Net 30']} />
            <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Active', 'Inactive']} />
          </form>
        )}
      </Modal>
    </div>
  );
}
