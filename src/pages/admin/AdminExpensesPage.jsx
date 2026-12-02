import { useState } from 'react';
import { Plus, Wallet } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const BLANK = { date: '', category: 'Packaging', vendor: '', amount: 0, mode: 'UPI', note: '', status: 'Paid' };

export default function AdminExpensesPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [editing, setEditing] = useState(null);

  const save = (event) => {
    event.preventDefault();
    dispatch({ type: 'UPSERT', collection: 'expenses', item: { ...editing, id: editing.id || Date.now(), amount: Number(editing.amount) || 0 } });
    notify(editing.id ? 'Expense updated' : 'Expense added');
    setEditing(null);
  };

  const total = state.expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Expenses & payouts</h1><p className="muted">Track operating costs, packaging, fuel and rent.</p></div>
        <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0, 10) })}><Plus size={15} /> Add expense</button>
      </div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Total expenses</span><strong>{money(total)}</strong><span className="badge">Demo period</span></article>
        <article className="ad-stat-card"><span className="muted">Paid</span><strong>{money(state.expenses.filter((e) => e.status === 'Paid').reduce((s, e) => s + e.amount, 0))}</strong><span className="badge badge-green">Settled</span></article>
        <article className="ad-stat-card"><span className="muted">Pending</span><strong>{money(state.expenses.filter((e) => e.status !== 'Paid').reduce((s, e) => s + e.amount, 0))}</strong><span className="badge badge-amber">Due</span></article>
        <article className="ad-stat-card"><span className="muted">Entries</span><strong>{state.expenses.length}</strong><span className="badge"><Wallet size={12} /> Ledger</span></article>
      </div>
      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Date</th><th>Category</th><th>Vendor</th><th>Mode</th><th>Amount</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {state.expenses.map((e) => (
                <tr key={e.id}>
                  <td>{e.date}</td><td>{e.category}</td><td>{e.vendor}<div className="subtle">{e.note}</div></td><td>{e.mode}</td><td><b>{money(e.amount)}</b></td><td><StatusBadge value={e.status} /></td>
                  <td><button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...e })}>Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Modal open={!!editing} title={editing?.id ? 'Edit expense' : 'Add expense'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="exp-form" type="submit">Save</button></>}>
        {editing && (
          <form id="exp-form" className="ad-form-grid" onSubmit={save}>
            <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
            <SelectField label="Category" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} options={['Packaging', 'Fuel', 'Rent', 'Salaries', 'Marketing', 'Utilities', 'Maintenance', 'Other']} />
            <InputField label="Vendor" value={editing.vendor} onChange={(e) => setEditing({ ...editing, vendor: e.target.value })} />
            <InputField label="Amount ₹" type="number" value={editing.amount} onChange={(e) => setEditing({ ...editing, amount: e.target.value })} />
            <SelectField label="Payment mode" value={editing.mode} onChange={(e) => setEditing({ ...editing, mode: e.target.value })} options={['UPI', 'Card', 'Cash', 'Bank']} />
            <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Paid', 'Pending']} />
            <InputField label="Note" className="span-2" value={editing.note} onChange={(e) => setEditing({ ...editing, note: e.target.value })} />
          </form>
        )}
      </Modal>
    </div>
  );
}
