import { FileText, LockKeyhole, Server, ShieldCheck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField } from '../../components/ui/Fields';

const CHECKS = [
  ['httpsEnabled', 'HTTPS / SSL', 'Redirect all web traffic and secure static assets'],
  ['tokenAuth', 'Server-side token auth', 'OTP sessions must be verified on every protected request'],
  ['dataEncryption', 'Data encryption', 'Encrypt phone numbers, addresses and payment references at rest'],
  ['pciCompliance', 'Gateway PCI scope', 'Use hosted checkout so card data never touches our servers'],
  ['privacyPolicy', 'Privacy policy', 'Publish collection, retention and grating (grievance) details'],
  ['termsPublished', 'Terms of service', 'Cover cut weights, delivery slots, refunds and cancellations'],
  ['fssaiLicense', 'FSSAI licence display', 'Show valid licence number on storefront and invoices'],
];

export default function AdminSecurityPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const settings = state.settings;
  const set = (patch) => dispatch({ type: 'SET_SETTINGS', patch });

  const enabled = CHECKS.filter(([key]) => settings[key]).length;

  return (
    <div className="ad-security-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Compliance preview</div>
          <h1 className="ad-page-title">Security & compliance</h1>
          <p className="muted">Production checklist for payments, personal data and food-safety disclosure.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => notify('Compliance checklist saved to demo state')}>Save checklist</button>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Checklist progress</span><strong>{enabled}/{CHECKS.length}</strong><span className="badge badge-green">Demo targets</span></article>
        <article className="ad-stat-card"><span className="muted">Payment mode</span><strong>{settings.razorpayMode}</strong><span className="badge badge-amber">Gateway preview</span></article>
        <article className="ad-stat-card"><span className="muted">Personal data</span><strong>Local only</strong><span className="badge">Prototype</span></article>
        <article className="ad-stat-card"><span className="muted">Compliance body</span><strong>FSSAI</strong><span className="badge">Hyderabad</span></article>
      </div>

      <div className="ad-two-col">
        <section className="panel ad-panel">
          <h3 className="panel-title"><ShieldCheck size={16} /> Security controls</h3>
          <div className="ad-toggle-list">
            {CHECKS.map(([key, title, body]) => (
              <div className="ad-toggle-row" key={key}>
                <div><b>{title}</b><div className="subtle">{body}</div></div>
                <button
                  className={`ad-switch${settings[key] ? ' on' : ''}`}
                  onClick={() => set({ [key]: !settings[key] })}
                  aria-label={`Toggle ${title}`}
                ><span /></button>
              </div>
            ))}
          </div>
        </section>

        <div>
          <section className="panel ad-panel">
            <h3 className="panel-title"><FileText size={16} /> Legal identifiers</h3>
            <div className="ad-form-grid">
              <InputField label="FSSAI licence number" value={settings.fssaiNumber} onChange={(event) => set({ fssaiNumber: event.target.value })} />
              <InputField label="GSTIN (optional)" value={settings.gstin} onChange={(event) => set({ gstin: event.target.value })} />
            </div>
            <div className="sf-inline-note"><LockKeyhole size={15} /> Do not store live gateway secrets in this browser-state prototype.</div>
          </section>

          <section className="panel ad-panel" style={{ marginTop: 20 }}>
            <h3 className="panel-title"><Server size={16} /> Production handover</h3>
            <ul className="sf-check-list">
              <li><ShieldCheck size={16} /> Move state to a secured Node/MongoDB API</li>
              <li><ShieldCheck size={16} /> Verify Razorpay webhooks and refund flows</li>
              <li><ShieldCheck size={16} /> Add rate limits to OTP and login endpoints</li>
              <li><ShieldCheck size={16} /> Review audit logs and enable encrypted backups</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
