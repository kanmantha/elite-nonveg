import { useMemo, useState } from 'react';
import { KeyRound, Plus, ShieldCheck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';

const ACCESS = { Owner: 'Full access', Operations: 'Orders, POS, stock, finance ops', Growth: 'CRM, reviews, content' };
const ALL_MODULES = ['Overview','Orders & POS','Products & Stock','Customers & CRM','Growth & Loyalty','Delivery & Quality','Finance','Administration'];
const ROLE_MODULES = {
  Owner: ALL_MODULES,
  Operations: ['Overview','Orders & POS','Products & Stock','Delivery & Quality','Finance','Administration'],
  Growth: ['Overview','Customers & CRM','Growth & Loyalty'],
};

export default function AdminTeamPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [showInvite, setShowInvite] = useState(false);
  const [draft, setDraft] = useState({ name: '', email: '', role: 'Operations' });
  const canEdit = state.adminRole === 'Owner';

  const invite = (e) => {
    e.preventDefault();
    if (!canEdit) return notify('Only Owner can manage team');
    if (!draft.name.trim() || !draft.email.includes('@')) return notify('Enter a valid name and email');
    dispatch({ type: 'UPSERT', collection: 'team', item: { id: Date.now(), ...draft, access: ACCESS[draft.role], status: 'Active', modules: ROLE_MODULES[draft.role] } });
    setDraft({ name: '', email: '', role: 'Operations' }); setShowInvite(false); notify('Team member added');
  };

  return (
    <div>
      <div className="ad-page-head">
        <div><div className="eyebrow">Administration</div><h1 className="ad-page-title">Team & Permissions / RBAC</h1><p className="muted">Role-based module access. Use “View as” to preview.</p></div>
        {canEdit && <button className="btn" onClick={() => setShowInvite(true)}><Plus size={16} /> Add member</button>}
      </div>

      <div className="ad-role-grid">
        {Object.entries(ACCESS).map(([role, access]) => (
          <article className={`ad-role-card${state.adminRole === role ? ' active' : ''}`} key={role}>
            <span><ShieldCheck size={18} /></span><b>{role}</b><p className="muted">{access}</p>
            <div className="subtle" style={{ marginBottom: 10 }}>Modules: {ROLE_MODULES[role].join(', ')}</div>
            <button className="btn btn-sm btn-outline" onClick={() => dispatch({ type: 'SET_ADMIN_ROLE', role })}>{state.adminRole === role ? 'Current view' : 'Preview role'}</button>
          </article>
        ))}
      </div>

      <section className="panel ad-panel" style={{ marginTop: 20 }}>
        <h3 className="panel-title">Team members</h3>
        <div className="table-wrap"><table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th><th>Status</th><th></th></tr></thead><tbody>
          {state.team.map((m) => (
            <tr key={m.id}><td><b>{m.name}</b></td><td>{m.email}</td><td>{m.role}</td><td><span className="badge"><KeyRound size={12} /> {m.access}</span></td><td><StatusBadge value={m.status} /></td>
            <td>{canEdit && m.role !== 'Owner' && <button className="icon-btn danger" onClick={() => dispatch({ type: 'DELETE', collection: 'team', id: m.id })}>×</button>}</td></tr>
          ))}
        </tbody></table></div>
      </section>

      <Modal open={showInvite} title="Add team member" onClose={() => setShowInvite(false)} footer={<><button className="btn btn-outline" onClick={() => setShowInvite(false)}>Cancel</button><button className="btn" form="team-form" type="submit">Add member</button></>}>
        <form id="team-form" className="ad-form-grid" onSubmit={invite}>
          <InputField label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
          <InputField label="Email" type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} required />
          <SelectField label="Role" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} options={Object.keys(ACCESS)} />
        </form>
      </Modal>
    </div>
  );
}
