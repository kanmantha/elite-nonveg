import { BadgeCheck, Crown, Gift, Wallet } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField } from '../../components/ui/Fields';
import { MEMBERSHIP_PLANS } from '../../data/categories';
import { money } from '../../utils/format';

export default function AdminMembershipPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const settings = state.settings;
  const set = (patch) => dispatch({ type: 'SET_SETTINGS', patch });

  return (
    <div className="ad-membership-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Loyalty</div>
          <h1 className="ad-page-title">Membership & rewards</h1>
          <p className="muted">Plans, wallet credit and referral rewards shown on the storefront.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => notify('Membership settings saved')}>Save</button>
      </div>

      <div className="ad-role-grid">
        {MEMBERSHIP_PLANS.map((plan) => (
          <article className={`ad-role-card${plan.featured ? ' active' : ''}`} key={plan.id}>
            <span><Crown size={18} /></span>
            <b>{plan.name} · {money(plan.price)}</b>
            <p className="muted">{plan.period}</p>
            <ul className="sf-check-list" style={{ margin: '10px 0' }}>
              {plan.perks.map((perk) => <li key={perk}><BadgeCheck size={14} /> {perk}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="ad-two-col" style={{ marginTop: 20 }}>
        <section className="panel ad-panel">
          <h3 className="panel-title"><Gift size={16} /> Referral programme</h3>
          <div className="ad-form-grid">
            <InputField label="Friend's minimum order ₹" type="number" value={settings.referralMin} onChange={(event) => set({ referralMin: Number(event.target.value) })} />
            <InputField label="Referrer credit %" type="number" value={settings.referralPercent} onChange={(event) => set({ referralPercent: Number(event.target.value) })} />
          </div>
          <div className="ad-toggle-row" style={{ marginTop: 14 }}>
            <div><b>Programme enabled</b><div className="subtle">Shown on the account page</div></div>
            <button className={`ad-switch${settings.referralEnabled ? ' on' : ''}`} onClick={() => set({ referralEnabled: !settings.referralEnabled })} aria-label="Toggle referral programme"><span /></button>
          </div>
        </section>

        <section className="panel ad-panel">
          <h3 className="panel-title"><Wallet size={16} /> Wallet snapshot</h3>
          <div className="ad-report-list" style={{ marginTop: 14 }}>
            <div className="ad-report-row"><span>Guest wallet balance</span><b>{money(state.user.wallet)}</b></div>
            <div className="ad-report-row"><span>Current member plan</span><b>{state.user.membership}</b></div>
            <div className="ad-report-row"><span>Referral code</span><b>{state.user.referralCode}</b></div>
            <div className="ad-report-row"><span>VIP customers</span><b>{state.customers.filter((customer) => customer.tag === 'VIP').length}</b></div>
          </div>
          <div className="subtle" style={{ marginTop: 12 }}>Wallet credit is simulated locally; real ledger entries need a backend.</div>
        </section>
      </div>
    </div>
  );
}
