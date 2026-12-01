import { CreditCard, LockKeyhole, MessageCircle, Snowflake, Truck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField, SelectField } from '../../components/ui/Fields';

export default function AdminSettingsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const settings = state.settings;
  const set = (patch) => dispatch({ type: 'SET_SETTINGS', patch });

  return (
    <div className="ad-settings-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Administration</div>
          <h1 className="ad-page-title">Delivery & payments</h1>
          <p className="muted">Configure cutoffs, integrations and notification preferences. Demo only.</p>
        </div>
        <button className="btn" onClick={() => notify('Settings saved to browser storage')}>Save settings</button>
      </div>

      <div className="ad-two-col">
        <section className="panel ad-panel">
          <h3 className="panel-title"><Truck size={16} /> Delivery rules</h3>
          <div className="ad-form-grid">
            <InputField label="Store name" value={settings.storeName} onChange={(event) => set({ storeName: event.target.value })} />
            <InputField label="City" value={settings.city} onChange={(event) => set({ city: event.target.value })} />
            <InputField label="Same-day cutoff" type="time" value={settings.sameDayCutoff} onChange={(event) => set({ sameDayCutoff: event.target.value })} />
            <InputField label="Fish pre-book cutoff" type="time" value={settings.fishCutoff} onChange={(event) => set({ fishCutoff: event.target.value })} />
            <InputField label="Morning slot" value={settings.morningSlot} onChange={(event) => set({ morningSlot: event.target.value })} />
            <InputField label="Evening slot" value={settings.eveningSlot} onChange={(event) => set({ eveningSlot: event.target.value })} />
          </div>
          <div className="sf-inline-note"><Snowflake size={15} /> Cutoffs drive which delivery slots appear at checkout.</div>
        </section>

        <section className="panel ad-panel">
          <h3 className="panel-title"><CreditCard size={16} /> Payments & security</h3>
          <div className="ad-form-grid">
            <SelectField label="Payment gateway mode" value={settings.razorpayMode} onChange={(event) => set({ razorpayMode: event.target.value })} options={['Test', 'Live']} />
            <SelectField label="Token auth" value="Enabled (demo)" onChange={() => {}} options={['Enabled (demo)']} />
            <SelectField label="Data encryption" value="AES-256 (planned)" onChange={() => {}} options={['AES-256 (planned)']} />
            <SelectField label="Fraud checks" value="Basic rules (planned)" onChange={() => {}} options={['Basic rules (planned)']} />
          </div>
          <div className="sf-inline-note"><LockKeyhole size={15} /> No real credentials are stored. HTTPS, Cloudflare and backups are production tasks.</div>
        </section>
      </div>

      <div className="ad-two-col" style={{ marginTop: 20 }}>
        <section className="panel ad-panel">
          <h3 className="panel-title"><MessageCircle size={16} /> Integrations</h3>
          <div className="ad-toggle-list">
            {[
              ['whatsappConnected', 'WhatsApp Business API', 'Abandoned cart and delivery updates'],
              ['autoSocial', 'Auto social studio', 'Generate posts from catalogue events'],
              ['referralEnabled', 'Referral programme', 'Wallet credit for friend orders'],
            ].map(([key, title, body]) => (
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

        <section className="panel ad-panel">
          <h3 className="panel-title">Referral settings</h3>
          <div className="ad-form-grid">
            <InputField label="Minimum friend order ₹" type="number" value={settings.referralMin} onChange={(event) => set({ referralMin: Number(event.target.value) })} />
            <InputField label="Referral credit %" type="number" value={settings.referralPercent} onChange={(event) => set({ referralPercent: Number(event.target.value) })} />
          </div>
          <div className="ad-infra-grid">
            {['HTTPS / SSL', 'Cloudflare CDN', 'Daily backups', 'Encrypted tokens'].map((item) => (
              <span className="badge" key={item}><LockKeyhole size={12} /> {item}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
