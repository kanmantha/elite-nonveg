import { Link } from 'react-router-dom';
import { BadgeCheck, HeartHandshake, Leaf, ShieldCheck, Snowflake, Truck } from 'lucide-react';
import SectionHeading from '../../components/ui/SectionHeading';
import { useToast } from '../../app/ToastContext';

const PILLARS = [
  { icon: Leaf, title: 'Responsible sourcing', body: 'Trusted farms and coastal suppliers with regular quality checks.' },
  { icon: ShieldCheck, title: 'Clean processing', body: 'Dedicated cutting area, sanitised tools and food-grade packaging.' },
  { icon: Snowflake, title: 'Cold chain', body: 'Insulated boxes and gel packs from our kitchen to your door.' },
  { icon: Truck, title: 'Own last mile', body: 'Trained riders who understand timing, handling and customer care.' },
];

export default function AboutPage() {
  const notify = useToast();

  return (
    <div className="sf-about-page">
      <section className="sf-about-hero">
        <div className="container sf-about-hero-grid">
          <div>
            <div className="eyebrow">Our standards</div>
            <h1>Freshness is a process,<br />not a promise.</h1>
            <p className="muted">
              Elite Nonveg began with a simple idea: Hyderabad families deserve market-fresh meat and
              seafood without the early-morning trip. We built the sourcing, cutting and delivery
              workflow around that idea.
            </p>
          </div>
          <img src="/images/categories/fish.jpg" alt="Fresh fish at the market" />
        </div>
      </section>

      <section className="container sf-section">
        <SectionHeading eyebrow="What we stand for" title="Four things we never compromise on" />
        <div className="sf-about-pillars">
          {PILLARS.map((pillar) => (
            <article key={pillar.title}>
              <span><pillar.icon size={21} /></span>
              <h3>{pillar.title}</h3>
              <p className="muted">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-about-promise">
        <div className="container sf-about-promise-grid">
          <div>
            <h2 className="section-title">Our freshness guarantee</h2>
            <p className="muted">
              If a product does not arrive fresh, cleanly packed or as per the chosen cut, contact us
              within 24 hours. We will replace the item or refund it — no lengthy forms.
            </p>
            <ul className="sf-check-list">
              <li><BadgeCheck size={16} /> Cut and packed after your order</li>
              <li><BadgeCheck size={16} /> Sealed, tamper-evident packing</li>
              <li><BadgeCheck size={16} /> Quick replacement or refund</li>
            </ul>
          </div>
          <div className="panel sf-about-contact">
            <HeartHandshake size={26} />
            <h3>Talk to a human</h3>
            <p className="muted">Our team is available during delivery hours for order help and custom cuts.</p>
            <button className="btn btn-block" onClick={() => notify('Support chat opened in demo mode')}>Start a chat</button>
            <Link to="/shop" className="sf-link-button">Or browse fresh products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
