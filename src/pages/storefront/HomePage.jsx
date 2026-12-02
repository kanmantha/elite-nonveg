import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock3, Headset, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../app/StoreContext';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'Fresh & Hygienic',
    title: 'Premium Quality\nFresh Meat & Seafood',
    text: 'Farm-fresh chicken, tender mutton, coastal fish, prawns and crabs delivered to your doorstep.',
    cta: 'Shop Now',
    to: '/shop',
    image: '/images/categories/chicken.jpg',
    tone: 'dark',
  },
  {
    id: 2,
    eyebrow: 'Seafood Specials',
    title: 'Fresh From The\nCoast To Your Kitchen',
    text: 'Cleaned, cut and packed on order. Pre-book your favourite fish and seafood.',
    cta: 'Explore Fish',
    to: '/shop?category=fish',
    image: '/images/categories/fish.jpg',
    tone: 'dark',
  },
  {
    id: 3,
    eyebrow: 'Business Bulk Orders',
    title: 'Bulk Supply For\nRestaurants & Hotels',
    text: 'Reliable quality, competitive pricing and scheduled delivery for your business.',
    cta: 'Bulk Orders',
    to: '/shop?category=bulk-business-orders',
    image: '/images/categories/cooked.jpg',
    tone: 'dark',
  },
];

const PERKS = [
  { icon: Truck, title: 'Free Shipping', text: 'On orders above Rs.699' },
  { icon: ShieldCheck, title: 'Hygienic Packing', text: 'Food-grade standards' },
  { icon: Clock3, title: 'Same Day Delivery', text: 'Order before cut-off time' },
  { icon: Headset, title: 'Support', text: 'Call 8886522260' },
];

export default function HomePage() {
  const { state } = useStore();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const bestSelling = useMemo(() => {
    return [...state.products].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
  }, [state.products]);

  const chicken = useMemo(() => state.products.filter((p) => p.category === 'Chicken').slice(0, 4), [state.products]);
  const seafood = useMemo(() => state.products.filter((p) => ['Sea Food', 'Fresh Water', 'Prawns', 'Crabs'].includes(p.category)).slice(0, 4), [state.products]);

  const active = SLIDES[slide];

  return (
    <div className="en-home">
      <section className="en-hero">
        <div className="en-hero-slide" style={{ backgroundImage: `linear-gradient(90deg, rgba(20,20,20,.72), rgba(20,20,20,.35)), url(${active.image})` }}>
          <div className="container en-hero-inner">
            <div className="en-hero-copy">
              <div className="en-hero-eyebrow">{active.eyebrow}</div>
              <h1>{active.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h1>
              <p>{active.text}</p>
              <Link to={active.to} className="btn btn-lg">{active.cta}</Link>
            </div>
          </div>
        </div>
        <button className="en-hero-nav prev" onClick={() => setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)} aria-label="Previous slide"><ChevronLeft size={22} /></button>
        <button className="en-hero-nav next" onClick={() => setSlide((s) => (s + 1) % SLIDES.length)} aria-label="Next slide"><ChevronRight size={22} /></button>
        <div className="en-hero-dots">
          {SLIDES.map((s, i) => <button key={s.id} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} />)}
        </div>
      </section>

      <section className="en-perks">
        <div className="container en-perks-grid">
          {PERKS.map((p) => (
            <div key={p.title} className="en-perk">
              <span className="en-perk-icon"><p.icon size={22} /></span>
              <div><b>{p.title}</b><small>{p.text}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="container en-section">
        <div className="en-section-head center">
          <div className="eyebrow">Shop by category</div>
          <h2 className="section-title">Popular Categories</h2>
        </div>
        <div className="en-category-grid">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/shop?category=${cat.id}`} className="en-category-card">
              <div className="en-category-img"><img src={cat.image} alt={cat.name} loading="lazy" /></div>
              <div className="en-category-body">
                <b>{cat.name}</b>
                <small>{cat.tagline}</small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container en-section">
        <div className="en-section-head">
          <div>
            <div className="eyebrow">Top picks</div>
            <h2 className="section-title">Best Selling Products</h2>
          </div>
          <Link to="/shop" className="btn btn-outline btn-sm">View all</Link>
        </div>
        <div className="en-product-grid">
          {bestSelling.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="en-banner-strip">
        <div className="container en-banner-strip-inner">
          <div>
            <div className="eyebrow">Fresh daily</div>
            <h2>Quality You Can Trust</h2>
            <p>All our non-veg products are hygienic at higher standards. Cleaned, cut and packed after your order.</p>
          </div>
          <Link to="/about" className="btn">Know More</Link>
        </div>
      </section>

      <section className="container en-section">
        <div className="en-section-head">
          <div>
            <div className="eyebrow">Customer favourites</div>
            <h2 className="section-title">Chicken Specials</h2>
          </div>
          <Link to="/shop?category=chicken" className="btn btn-outline btn-sm">View all</Link>
        </div>
        <div className="en-product-grid">
          {chicken.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="container en-section">
        <div className="en-section-head">
          <div>
            <div className="eyebrow">From the coast</div>
            <h2 className="section-title">Fish & Seafood</h2>
          </div>
          <Link to="/shop?category=fish" className="btn btn-outline btn-sm">View all</Link>
        </div>
        <div className="en-product-grid">
          {seafood.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}
