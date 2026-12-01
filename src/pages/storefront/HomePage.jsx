import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  HeartHandshake,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import SectionHeading from '../../components/ui/SectionHeading';
import Rating from '../../components/ui/Rating';
import { CATEGORIES, DELIVERY_ZONES } from '../../data/categories';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';

const PROMISES = [
  { icon: Sparkles, title: 'Cut on order', body: 'Never pre-cut. Every piece is prepared after you order.' },
  { icon: Snowflake, title: 'Cold-chain delivery', body: 'Insulated boxes and gel packs keep freshness intact.' },
  { icon: ShieldCheck, title: 'Hygiene first', body: 'Clean processing area, food-grade packing, FSSAI focus.' },
  { icon: Clock3, title: 'Slots that suit you', body: 'Same-day windows and next-morning fish pre-bookings.' },
];

const TESTIMONIALS = [
  {
    name: 'Ravi K.',
    area: 'Madhapur',
    quote: 'The biryani cuts were spot on and arrived chilled. I stopped visiting the market altogether.',
  },
  {
    name: 'Sana A.',
    area: 'Banjara Hills',
    quote: 'Vanjaram steaks were sliced exactly as requested. The pre-book reminder was a nice touch.',
  },
  {
    name: 'Kiran R.',
    area: 'Gachibowli',
    quote: 'Clean packing, polite rider and fair prices. The pickle range is genuinely good.',
  },
];

export default function HomePage() {
  const { state } = useStore();
  const notify = useToast();
  const [pincode, setPincode] = useState('');

  const featured = state.products
    .filter((product) => ['EN-101', 'EN-105', 'EN-108', 'EN-111', 'EN-115', 'EN-117'].includes(product.id))
    .slice(0, 6);
  const zone = DELIVERY_ZONES.find((item) => item.pincode === pincode);

  return (
    <div className="sf-home">
      <section className="sf-hero">
        <div className="sf-hero-bg" />
        <div className="container sf-hero-inner">
          <div className="sf-hero-copy">
            <span className="sf-hero-tag"><span className="dot" /> Fresh from the source · Hyderabad</span>
            <h1>
              Really fresh meat,<br />
              <em>delivered beautifully.</em>
            </h1>
            <p>
              Chicken, mutton, coastal fish, seafood and small-batch pickles — cut to your preference,
              packed hygienically and delivered to your door on your schedule.
            </p>
            <div className="sf-hero-actions">
              <Link to="/shop" className="btn btn-lg">Shop fresh cuts <ArrowRight size={18} /></Link>
              <Link to="/about" className="sf-hero-link">Our freshness standards</Link>
            </div>
            <form
              className="sf-pin-check"
              onSubmit={(event) => {
                event.preventDefault();
                notify(zone ? `Delivery available in ${zone.area}` : 'This pincode is not serviceable yet');
              }}
            >
              <MapPin size={17} />
              <input
                value={pincode}
                onChange={(event) => setPincode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter your 6-digit pincode"
                aria-label="Pincode"
              />
              <button type="submit">Check</button>
            </form>
            {zone && <div className="sf-pin-result"><BadgeCheck size={14} /> {zone.area} · {zone.sameDay ? 'Same-day available' : 'Pre-book delivery'}</div>}
          </div>

          <div className="sf-hero-stats">
            <div><strong>60+</strong><span>Fresh cuts & packs</span></div>
            <div><strong>6</strong><span>Hyderabad zones</span></div>
            <div><strong>4.8★</strong><span>Average rating</span></div>
          </div>
        </div>
      </section>

      <section className="sf-promise-bar">
        <div className="container sf-promise-grid">
          {PROMISES.map((item) => (
            <div key={item.title} className="sf-promise">
              <span><item.icon size={19} /></span>
              <div><b>{item.title}</b><small>{item.body}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="container sf-section">
        <SectionHeading
          eyebrow="Shop by category"
          title="Everything fresh, in one basket"
          description="From everyday chicken to weekend seafood, find your cut and cooking style."
          linkTo="/shop"
          linkLabel="Browse all products"
        />
        <div className="sf-category-grid">
          {CATEGORIES.map((category) => (
            <Link key={category.id} to={`/shop?category=${category.id}`} className="sf-category-card">
              <img src={category.image} alt={category.name} loading="lazy" />
              <div className="sf-category-overlay" />
              <div className="sf-category-copy">
                <b>{category.name}</b>
                <span>{category.tagline}</span>
              </div>
              <span className="sf-category-arrow"><ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container sf-section">
        <SectionHeading
          eyebrow="Most loved today"
          title="Fresh picks for your kitchen"
          description="Recommended from what Hyderabad is cooking this week."
          linkTo="/shop"
        />
        <div className="sf-product-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="sf-story">
        <div className="container sf-story-grid">
          <div className="sf-story-media">
            <img src="/images/categories/chicken.jpg" alt="Fresh chicken being prepared" loading="lazy" />
            <div className="sf-story-badge"><ShieldCheck size={18} /> FSSAI-focused process</div>
          </div>
          <div className="sf-story-copy">
            <div className="eyebrow">Why Elite Nonveg</div>
            <h2 className="section-title">Freshness you can see. Care you can taste.</h2>
            <p className="muted">
              We work with trusted farms and coastal suppliers, then handle the last mile ourselves.
              That means shorter holding times, cleaner cuts and a delivery partner who knows how to
              keep your order chilled.
            </p>
            <ul className="sf-check-list">
              <li><BadgeCheck size={17} /> Fresh-cut only after your order is placed</li>
              <li><BadgeCheck size={17} /> Cleaning, cutting and packing in a dedicated area</li>
              <li><BadgeCheck size={17} /> Insulated delivery with temperature-controlled packaging</li>
              <li><BadgeCheck size={17} /> Clear weights, cuts and pricing — no surprises</li>
            </ul>
            <Link to="/about" className="btn btn-outline">Read our standards <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="container sf-section">
        <div className="sf-split-grid">
          <div className="sf-split-card sf-split-sameday">
            <span className="badge badge-green"><Truck size={12} /> Same-day</span>
            <h3>Dinner tonight? We've got it.</h3>
            <p>Order chicken, mutton, ready-to-cook packs and pickles before 4 PM for a same-day window.</p>
            <Link to="/shop" className="btn btn-dark btn-sm">Shop same-day <ArrowRight size={15} /></Link>
          </div>
          <div className="sf-split-card sf-split-fish">
            <span className="badge badge-amber"><Snowflake size={12} /> Next morning</span>
            <h3>Fish & seafood, pre-booked fresh.</h3>
            <p>Choose your cut before 6 PM and receive a chilled coastal catch the next morning.</p>
            <Link to="/shop?category=fish" className="btn btn-sm">Pre-book a catch <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="sf-membership-band">
        <div className="container sf-membership-inner">
          <div>
            <div className="eyebrow">Elite Prime</div>
            <h2 className="section-title">Free delivery. Priority cuts. Every week.</h2>
            <p className="muted">Members save on every basket and get first access to weekend seafood drops.</p>
          </div>
          <Link to="/membership" className="btn btn-lg btn-dark">See membership plans <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="container sf-section">
        <SectionHeading eyebrow="Customer stories" title="Trusted at home, every week" />
        <div className="sf-testimonial-grid">
          {TESTIMONIALS.map((item) => (
            <div className="sf-testimonial" key={item.name}>
              <Rating value={5} />
              <p>“{item.quote}”</p>
              <div><b>{item.name}</b><span className="subtle"> · {item.area}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="container sf-section sf-home-blog">
        <SectionHeading
          eyebrow="From our kitchen"
          title="Cook better with our guides"
          linkTo="/about"
          linkLabel="More guides"
        />
        <div className="sf-blog-grid">
          {[
            { tag: 'Chicken', title: 'Choosing the right cut for dum biryani', read: '4 min read', image: '/images/categories/chicken.jpg' },
            { tag: 'Seafood', title: 'How to spot truly fresh sea fish', read: '5 min read', image: '/images/categories/fish.jpg' },
            { tag: 'Pickles', title: 'Storing your pickle jars the right way', read: '3 min read', image: '/images/categories/pickles.jpg' },
          ].map((post) => (
            <article className="sf-blog-card" key={post.title}>
              <img src={post.image} alt="" loading="lazy" />
              <div>
                <span className="badge badge-red">{post.tag}</span>
                <h3>{post.title}</h3>
                <span className="subtle">{post.read}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-bottom-cta">
        <div className="container sf-bottom-cta-inner">
          <HeartHandshake size={30} />
          <div>
            <h2>Fresh food, zero fuss.</h2>
            <p>Join thousands of Hyderabad households who shop at Elite Nonveg every week.</p>
          </div>
          <Link to="/shop" className="btn btn-lg"><Star size={16} /> Start your order</Link>
          <Link to="/rider-join" className="hide-mobile"><PackageCheck size={15} /> Want to deliver with us?</Link>
        </div>
      </section>
    </div>
  );
}
