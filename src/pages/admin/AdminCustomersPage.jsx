import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Search, UserRound } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

export default function AdminCustomersPage() {
  const { state } = useStore();
  const notify = useToast();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const view = params.get('view') === 'leads' ? 'leads' : 'customers';

  const customers = state.customers.filter((customer) => {
    const text = `${customer.name} ${customer.phone} ${customer.email} ${customer.tag}`.toLowerCase();
    return !search || text.includes(search.toLowerCase());
  });
  const leads = state.leads.filter((lead) => {
    const text = `${lead.name} ${lead.phone} ${lead.product} ${lead.stage}`.toLowerCase();
    return !search || text.includes(search.toLowerCase());
  });

  return (
    <div className="ad-customers-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">CRM</div>
          <h1 className="ad-page-title">{view === 'leads' ? 'Drop-off leads' : 'Customers'}</h1>
          <p className="muted">Recover abandoned carts and understand your repeat buyers.</p>
        </div>
      </div>

      <div className="ad-tabs">
        <button className={view === 'customers' ? 'active' : ''} onClick={() => setParams({})}>Customers · {state.customers.length}</button>
        <button className={view === 'leads' ? 'active' : ''} onClick={() => setParams({ view: 'leads' })}>Drop-off leads · {state.leads.length}</button>
      </div>

      <div className="ad-toolbar">
        <label className="ad-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, phone, product" /></label>
        <span className="badge">{view === 'leads' ? leads.length : customers.length} records</span>
      </div>

      {view === 'leads' ? (
        <section className="panel ad-panel">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Lead</th><th>Product</th><th>Cart value</th><th>Preferred slot</th><th>Stage</th><th>Drop-off reason</th><th>Action</th></tr></thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div className="ad-person-cell"><span><UserRound size={15} /></span><div><b>{lead.name}</b><small>{lead.phone} · {lead.source}</small></div></div>
                    </td>
                    <td>{lead.product}</td>
                    <td><b>{money(lead.cart)}</b></td>
                    <td>{lead.preferredDate}</td>
                    <td><StatusBadge value={lead.stage} /></td>
                    <td><span className="subtle">{lead.note}</span><div className="subtle">{lead.time}</div></td>
                    <td>
                      <button
                        className="btn btn-sm btn-soft"
                        onClick={() => notify(`WhatsApp follow-up queued for ${lead.name} (demo)`)}
                      >
                        <MessageCircle size={14} /> Follow up
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="panel ad-panel">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Customer</th><th>Contact</th><th>Orders</th><th>Lifetime spend</th><th>Last order</th><th>Tag</th><th>Source</th></tr></thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td><div className="ad-person-cell"><span><UserRound size={15} /></span><b>{customer.name}</b></div></td>
                    <td>{customer.phone}<div className="subtle">{customer.email}</div></td>
                    <td>{customer.orders}</td>
                    <td><b>{money(customer.spent)}</b></td>
                    <td>{customer.last}</td>
                    <td><StatusBadge value={customer.tag} /></td>
                    <td>{customer.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
