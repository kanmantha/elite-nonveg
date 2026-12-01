import { BadgeCheck, ClipboardCheck, ShieldCheck, Snowflake, Thermometer, Truck } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField, SelectField } from '../../components/ui/Fields';

const SOP = [
  'Fresh-cut only after the customer order is confirmed',
  'Separate sanitised cutting area for raw meat and seafood',
  'Food-grade vacuum or sealed packs with tamper evidence',
  'Insulated box with gel packs for every doorstep delivery',
  'Rider handover photo and temperature note for fish orders',
];

export default function AdminQualityPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const settings = state.settings;
  const set = (patch) => dispatch({ type: 'SET_SETTINGS', patch });

  const badges = [
    ['showFreshnessBadge', 'Fresh-cut on order', 'Shown on product cards and detail pages'],
    ['showHygieneBadge', 'Hygienically packed', 'Reinforces clean processing and food-grade packing'],
    ['showColdChainBadge', 'Cold-chain delivery', 'Shown in checkout and rider handover notes'],
  ];

  return (
    <div className="ad-quality-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Trust & operations</div>
          <h1 className="ad-page-title">Quality & hygiene</h1>
          <p className="muted">Standards behind the storefront badges and rider handover checklist.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => notify('Quality settings saved to demo state')}>Save</button>
      </div>

      <div className="ad-stat-grid">
        <article className="ad-stat-card"><span className="muted">Hygiene score</span><strong>{settings.qualityScore}%</strong><span className="badge badge-green">Internal audit</span></article>
        <article className="ad-stat-card"><span className="muted">Cold-chain range</span><strong>{settings.coldChainTemp}</strong><span className="badge">Insulated boxes</span></article>
        <article className="ad-stat-card"><span className="muted">Packing method</span><strong>{settings.packingType.split(' + ')[0]}</strong><span className="badge">Food grade</span></article>
        <article className="ad-stat-card"><span className="muted">SOP checkpoints</span><strong>{SOP.length}</strong><span className="badge badge-green">All active</span></article>
      </div>

      <div className="ad-two-col">
        <section className="panel ad-panel">
          <h3 className="panel-title"><BadgeCheck size={16} /> Storefront trust badges</h3>
          <div className="ad-toggle-list">
            {badges.map(([key, title, body]) => (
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
          <h3 className="panel-title"><Snowflake size={16} /> Cold-chain configuration</h3>
          <div className="ad-form-grid">
            <InputField label="Target temperature" value={settings.coldChainTemp} onChange={(event) => set({ coldChainTemp: event.target.value })} />
            <InputField label="Hygiene score" type="number" value={settings.qualityScore} onChange={(event) => set({ qualityScore: Number(event.target.value) })} />
            <SelectField
              label="Packing method"
              className="span-2"
              value={settings.packingType}
              onChange={(event) => set({ packingType: event.target.value })}
              options={['Insulated box + gel packs', 'Vacuum pack + gel packs', 'Food-grade tray + ice sheet']}
            />
          </div>
          <div className="sf-inline-note"><Thermometer size={15} /> Temperature values are configuration previews until sensor data is connected.</div>
        </section>
      </div>

      <section className="panel ad-panel" style={{ marginTop: 20 }}>
        <h3 className="panel-title"><ClipboardCheck size={16} /> Processing SOP</h3>
        <ul className="sf-check-list">
          {SOP.map((step) => <li key={step}><ShieldCheck size={16} /> {step}</li>)}
        </ul>
        <div className="ad-infra-grid">
          {['Cut on order', 'Sanitised tools', 'Sealed packing', 'Cold-chain transport'].map((item) => (
            <span className="badge badge-green" key={item}><Truck size={12} /> {item}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
