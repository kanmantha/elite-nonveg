import { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';

const TONES = { Open: 'badge-red', 'In progress': 'badge-amber', Resolved: 'badge-green' };

export default function AdminSupportPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [filter, setFilter] = useState('All');

  const tickets = state.supportTickets.filter((ticket) => filter === 'All' || ticket.status === filter);

  const update = (ticket, status) => {
    dispatch({ type: 'UPSERT', collection: 'supportTickets', item: { ...ticket, status } });
    notify(`Ticket ${ticket.id} moved to ${status}`);
  };

  return (
    <div className="ad-support-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Customer care</div>
          <h1 className="ad-page-title">Support tickets</h1>
          <p className="muted">Track quality complaints, slot changes and delivery feedback.</p>
        </div>
      </div>

      <div className="ad-tabs">
        {['All', 'Open', 'In progress', 'Resolved'].map((option) => (
          <button key={option} className={filter === option ? 'active' : ''} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>

      <div className="ad-review-list">
        {tickets.length === 0 && <div className="empty"><MessageCircle size={24} /><b>No {filter.toLowerCase()} tickets</b></div>}
        {tickets.map((ticket) => (
          <article className="panel ad-review-card" key={ticket.id}>
            <div className="row-between wrap">
              <div>
                <b>#{ticket.id} · {ticket.subject}</b>
                <div className="subtle">{ticket.customer} · {ticket.phone} · {ticket.opened}</div>
              </div>
              <span className={`badge ${TONES[ticket.status] || ''}`}>{ticket.status}</span>
            </div>
            <p className="ad-review-text">{ticket.note}</p>
            <div className="row-between wrap">
              <span className={`badge ${ticket.priority === 'High' ? 'badge-red' : ticket.priority === 'Medium' ? 'badge-amber' : ''}`}>{ticket.priority} priority</span>
              <div className="ad-row-actions">
                <a className="btn btn-sm btn-outline" href={`tel:${ticket.phone}`}><Phone size={13} /> Call</a>
                <button className="btn btn-sm btn-outline" onClick={() => notify(`Reply drafted for ${ticket.customer} (demo)`)}><Send size={13} /> Reply</button>
                {ticket.status !== 'Resolved' && (
                  <button className="btn btn-sm" onClick={() => update(ticket, 'Resolved')}><CheckCircle2 size={13} /> Resolve</button>
                )}
                {ticket.status === 'Open' && (
                  <button className="btn btn-sm btn-outline" onClick={() => update(ticket, 'In progress')}>Start</button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
