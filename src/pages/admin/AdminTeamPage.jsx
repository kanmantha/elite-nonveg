import { useState } from 'react';
import { KeyRound, Plus, ShieldCheck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';

const ACCESS = {
  Owner: 'Full access',
  Operations: 'Orders, POS, stock',
  Growth: 'CRM, reviews, content',
};

export default function AdminTeamPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [showInvite, setShowInvite] = useState(false);
  const [draft, setDraft] = useState({ name: '', email: '', role: 'Operations' });

  const invite = (event) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.email.includes('@')) return notify('Enter a valid name and email');
    dispatch({
      type: 'UPSERT',
      collection: 'team',
      item: { id: Date.now(), ...draft, access: ACCESS[draft.role], status: 'Active' },
    });
    setDraft({ name: '', email: '', role: 'Operations' });
    setShowInvite(false);
    notify('Team member added in demo mode');
  };

  return (
    <div className="ad-team-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Administration</div>
          <h1 className="ad-page-title">Team & permissions</h1>
          <p className="muted">Use “View as” in the header to preview role-based navigation.</p>
        </div>
        <button className="btn" onClick={() => setShowInvite(true)}><Plus size={16} /> Add member</button>
      </div>

      <div className="ad-role-grid">
        {Object.entries(ACCESS).map(([role, access]) => (
          <article className={`ad-role-card${state.adminRole === role ? ' active' : ''}`} key={role}>
            <span><ShieldCheck size={18} /></span>
            <b>{role}</b>
            <p className="muted">{access}</p>
            <button className="btn btn-sm btn-outline" onClick={() => dispatch({ type: 'SET_ADMIN_ROLE', role })}>
              {state.adminRole === role ? 'Current view' : 'Preview role'}
            </button>
          </article>
        ))}
      </div>

      <section className="panel ad-panel" style={{ marginTop: 20 }}>
        <h3 className="panel-title">Team members</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th><th>Status</th><th /></tr></thead>
            <tbody>
              {state.team.map((member) => (
                <tr key={member.id}>
                  <td><b>{member.name}</b></td>
                  <td>{member.email}</td>
                  <td>{member.role}</td>
                  <td><span className="badge"><KeyRound size={12} /> {member.access}</span></td>
                  <td><StatusBadge value={member.status} /></td>
                  <td><button className="icon-btn danger" onClick={() => dispatch({ type: 'DELETE', collection: 'team', id: member.id })} aria-label={`Remove ${member.name}`}>×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showInvite && (
        <Modal title="Add team member" onClose={() => setShowInvite(false)} footer={<><button className="btn btn-outline" onClick={() => setShowInvite(false)}>Cancel</button><button className="btn" form="team-form" type="submit">Add member</button></>}>
          <form id="team-form" className="ad-form-grid" onSubmit={invite}>
            <InputField label="Name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required />
            <InputField label="Email" type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} required />
            <SelectField label="Role" value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })} options={Object.keys(ACCESS)} />
          </form>
        </Modal>
      )}
    </div>
  );
}
