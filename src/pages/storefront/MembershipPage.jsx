import { Link } from 'react-router-dom';
import { BadgeCheck, Check, Crown, Gift, Sparkles, Truck, Wallet } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../../data/categories';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { money } from '../../utils/format';

const COMPARISONS = [
  ['Free delivery eligibility', 'Above ₹499', 'Unlimited', '12 orders'],
  ['Priority same-day slots', '—', '✓', '—'],
  ['Wallet credit', '2%', '5%', '—'],
  ['Weekend seafood early access', '✓', '✓', '—'],
];

export default function MembershipPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();

  const subscribe = (plan) => {
    dispatch({
      type: 'UPDATE_USER',
      patch: { membership: plan.name, wallet: state.user.wallet + Math.round(plan.price * 0.05) },
    });
    notify(`${plan.name} activated in demo mode · ${money(Math.round(plan.price * 0.05))} wallet credit added`);
  };

  return (
    <div className="sf-membership-page">
      <section className="sf-membership-hero">
        <div className="container">
          <div className="eyebrow">Elite Nonveg membership</div>
          <h1>Fresh every week.<br /><em>Less on every order.</em></h1>
          <p>One subscription for free delivery, priority cuts and small rewards that add up.</p>
        </div>
      </section>

      <section className="container sf-section">
        <div className="sf-plan-grid">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article className={`sf-plan-card${plan.featured ? ' featured' : ''}`} key={plan.id}>
              {plan.featured && <span className="sf-plan-ribbon"><Crown size={13} /> Most popular</span>}
              <h3>{plan.name}</h3>
              <div className="sf-plan-price"><strong>{money(plan.price)}</strong><span>/ {plan.period}</span></div>
              <ul className="sf-check-list">
                {plan.perks.map((perk) => <li key={perk}><Check size={16} /> {perk}</li>)}
              </ul>
              <button
                className={`btn btn-block ${plan.featured ? '' : 'btn-outline'}`}
                onClick={() => subscribe(plan)}
                disabled={state.user.membership === plan.name}
              >
                {state.user.membership === plan.name ? 'Current plan' : 'Choose plan'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="container sf-section">
        <div className="panel sf-compare-panel">
          <h2 className="section-title">Compare benefits</h2>
          <div className="table-wrap" style={{ marginTop: 20 }}>
            <table className="table">
              <thead><tr><th>Benefit</th><th>Fresh Club</th><th>Elite Prime</th><th>Family Table</th></tr></thead>
              <tbody>
                {COMPARISONS.map((row) => (
                  <tr key={row[0]}><td><b>{row[0]}</b></td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container sf-section sf-membership-perks">
        {[
          { icon: Truck, title: 'Delivery that pays for itself', body: 'Prime members skip delivery fees on every eligible order.' },
          { icon: Sparkles, title: 'First pick of fresh catches', body: 'Get early access before weekend fish and seafood drops go live.' },
          { icon: Wallet, title: 'Wallet credit on autopilot', body: 'Earn credit back on every basket, automatically added after delivery.' },
          { icon: Gift, title: 'Referral rewards', body: 'Invite friends and grow your wallet with every first order.' },
        ].map((perk) => (
          <div key={perk.title} className="sf-membership-perk">
            <span><perk.icon size={20} /></span>
            <b>{perk.title}</b>
            <p className="muted">{perk.body}</p>
          </div>
        ))}
      </section>

      <section className="sf-bottom-cta">
        <div className="container sf-bottom-cta-inner">
          <BadgeCheck size={30} />
          <div><h2>Ready to make fresh a habit?</h2><p>Start with a plan or explore the shop first.</p></div>
          <Link to="/shop" className="btn btn-lg">Shop fresh cuts</Link>
        </div>
      </section>
    </div>
  );
}
