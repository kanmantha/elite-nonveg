import { Building2, Mail, Phone, Send } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

export default function AdminBulkOrdersPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();

  const update = (lead, status) => {
    dispatch({ type: 'UPSERT', collection: 'bulkLeads', item: { ...lead, status } });
    notify(`${lead.business} moved to ${status}`);
  };

  return (
    <div className="ad-bulk-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Wholesale pipeline</div>
          <h1 className="ad-page-title">Bulk & corporate orders</h1>
          <p className="muted">Restaurant, cafe and small-hotel enquiries with weekly recurring demand.</p>
        </div>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Active enquiries</span><strong>{state.bulkLeads.length}</strong><span className="badge">This month</span></article>
        <article className="ad-stat-card"><span className="muted">Potential value</span><strong>{money(state.bulkLeads.reduce((sum, lead) => sum + lead.value, 0))}</strong><span className="badge badge-green">Per week</span></article>
        <article className="ad-stat-card"><span className="muted">Quotes sent</span><strong>{state.bulkLeads.filter((lead) => lead.status !== 'New').length}</strong><span className="badge badge-amber">Follow up</span></article>
        <article className="ad-stat-card"><span className="muted">Avg order size</span><strong>{money(Math.round(state.bulkLeads.reduce((sum, lead) => sum + lead.value, 0) / Math.max(1, state.bulkLeads.length)))}</strong><span className="badge">Weekly</span></article>
      </div>

      <section className="panel ad-panel">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Business</th><th>Contact</th><th>Requirement</th><th>Weekly value</th><th>Stage</th><th>Action</th></tr></thead>
            <tbody>
              {state.bulkLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <div className="ad-person-cell">
                      <span><Building2 size={15} /></span>
                      <div><b>{lead.business}</b><small>{lead.city}</small></div>
                    </div>
                  </td>
                  <td>{lead.contact}<div className="subtle"><Phone size={10} /> {lead.phone}</div></td>
                  <td>{lead.item}<div className="subtle">{lead.note}</div></td>
                  <td><b>{money(lead.value)}</b></td>
                  <td><StatusBadge value={lead.status} /></td>
                  <td>
                    <div className="ad-row-actions">
                      <button className="btn btn-sm btn-soft" onClick={() => notify(`Quote emailed to ${lead.business} (demo)`)}><Send size={13} /> Quote</button>
                      <button className="btn btn-sm btn-outline" onClick={() => update(lead, lead.status === 'New' ? 'Quote sent' : 'Negotiation')}>
                        {lead.status === 'New' ? 'Send quote' : 'Advance'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel ad-panel" style={{ marginTop: 20 }}>
        <h3 className="panel-title"><Mail size={16} /> Bulk order workflow</h3>
        <div className="ad-report-list" style={{ marginTop: 14 }}>
          {[
            'Enquiry captured with business, contact and weekly quantity',
            'Custom rate card generated from live catalogue prices',
            'Delivery slots reserved in the chosen service area',
            'Recurring invoice and cold-chain handover confirmed',
          ].map((step) => <div className="ad-report-row" key={step}><span>{step}</span></div>)}
        </div>
      </section>
    </div>
  );
}
