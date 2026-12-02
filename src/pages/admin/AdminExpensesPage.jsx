import { useMemo, useState } from 'react';
import { Download, Plus, Wallet } from 'lucide-react';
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
  const canEdit = state.adminRole !== 'Growth';
  const total = state.expenses.reduce((s, e) => s + e.amount, 0);

  const byCategory = useMemo(() => {
    const map = {};
    state.expenses.forEach((e) => { map[e.category] = (map[e.category] || 0) + e.amount; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [state.expenses]);

  const save = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('No permission');
    dispatch({ type: 'UPSERT', collection: 'expenses', item: { ...editing, id: editing.id || Date.now(), amount: Number(editing.amount) || 0 } });
    notify(editing.id ? 'Expense updated' : 'Expense added'); setEditing(null);
  };

  const exportCsv = () => {
    const header = 'date,category,vendor,amount,mode,status,note\n';
    const body = state.expenses.map((e) => [e.date,e.category,e.vendor,e.amount,e.mode,e.status,(e.note||'').replace(/,/g,' ')].join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([header+body], {type:'text/csv'})); a.download='expenses.csv'; a.click(); URL.revokeObjectURL(a.href); notify('Expenses exported');
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Expenses & Payouts</h1><p className="muted">Track operating costs and category-wise spend.</p></div>
        <div className="ad-row-actions"><button className="btn btn-outline btn-sm" onClick={exportCsv}><Download size={14} /> Export</button>{canEdit && <button className="btn" onClick={() => setEditing({ ...BLANK, date: new Date().toISOString().slice(0,10) })}><Plus size={15} /> Add expense</button>}</div>
      </div>
      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Total expenses</span><strong>{money(total)}</strong><span className="badge">All</span></article>
        <article className="ad-stat-card"><span className="muted">Paid</span><strong>{money(state.expenses.filter((e) => e.status === 'Paid').reduce((s, e) => s + e.amount, 0))}</strong><span className="badge badge-green">Settled</span></article>
        <article className="ad-stat-card"><span className="muted">Pending</span><strong>{money(state.expenses.filter((e) => e.status !== 'Paid').reduce((s, e) => s + e.amount, 0))}</strong><span className="badge badge-amber">Due</span></article>
        <article className="ad-stat-card"><span className="muted">Entries</span><strong>{state.expenses.length}</strong><span className="badge"><Wallet size={12} /> Ledger</span></article>
      </div>
      <div className="ad-two-col">
        <section className="panel ad-panel">
          <div className="table-wrap"><table className="table"><thead><tr><th>Date</th><th>Category</th><th>Vendor</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
            {state.expenses.map((e) => <tr key={e.id}><td>{e.date}</td><td>{e.category}</td><td>{e.vendor}<div className="subtle">{e.note}</div></td><td><b>{money(e.amount)}</b></td><td><StatusBadge value={e.status} /></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={() => setEditing({ ...e })}>Edit</button>}</td></tr>)}
          </tbody></table></div>
        </section>
        <section className="panel ad-panel">
          <h3 className="panel-title">Category report</h3>
          <div className="ad-mix-list" style={{ marginTop: 14 }}>
            {byCategory.map(([cat, amt]) => (
              <div className="ad-mix-row" key={cat}><div className="row-between"><b>{cat}</b><span>{money(amt)}</span></div><div className="ad-progress-track"><span className="green" style={{ width: `${Math.max(6, (amt / Math.max(total,1)) * 100)}%` }} /></div></div>
            ))}
          </div>
        </section>
      </div>
      <Modal open={!!editing} title={editing?.id ? 'Edit expense' : 'Add expense'} onClose={() => setEditing(null)} footer={<><button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn" form="exp-form" type="submit">Save</button></>}>
        {editing && <form id="exp-form" className="ad-form-grid" onSubmit={save}>
          <InputField label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
          <SelectField label="Category" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} options={['Packaging','Fuel','Rent','Salaries','Marketing','Utilities','Maintenance','Other']} />
          <InputField label="Vendor" value={editing.vendor} onChange={(e) => setEditing({ ...editing, vendor: e.target.value })} />
          <InputField label="Amount ₹" type="number" value={editing.amount} onChange={(e) => setEditing({ ...editing, amount: e.target.value })} />
          <SelectField label="Payment mode" value={editing.mode} onChange={(e) => setEditing({ ...editing, mode: e.target.value })} options={['UPI','Card','Cash','Bank']} />
          <SelectField label="Status" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} options={['Paid','Pending']} />
          <InputField label="Note" className="span-2" value={editing.note} onChange={(e) => setEditing({ ...editing, note: e.target.value })} />
        </form>}
      </Modal>
    </div>
  );
}
