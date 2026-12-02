import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BadgeCheck,
  Heart,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Truck,
} from 'lucide-react';
import ProductCard from '../../components/storefront/ProductCard';
import Rating from '../../components/ui/Rating';
import { DELIVERY_ZONES } from '../../data/categories';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { money, todayLabel } from '../../utils/format';
import { unitPrice } from '../../utils/pricing';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const notify = useToast();
  const product = state.products.find((item) => item.id === id);
  const [weight, setWeight] = useState('');
  const [cutting, setCutting] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('description');
  const [pincode, setPincode] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    if (product) {
      setWeight(product.weights[0].label);
      setCutting(product.cutting[0]?.name || '');
      setQuantity(1);
      dispatch({ type: 'VIEW_PRODUCT', id: product.id });
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="container sf-not-found">
        <h1>Product not found</h1>
        <p className="muted">This item may have been removed from the catalogue.</p>
        <Link to="/shop" className="btn">Back to shop</Link>
      </div>
    );
  }

  const price = unitPrice(product, weight, cutting);
  const zone = DELIVERY_ZONES.find((item) => item.pincode === pincode);
  const wished = state.wishlist.includes(product.id);
  const approvedReviews = state.reviews.filter((review) => review.status === 'Approved');
  const related = state.products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', product, weight, cutting, quantity });
    notify(`${quantity} × ${product.name} added to cart`);
  };

  const submitReview = (event) => {
    event.preventDefault();
    if (!reviewText.trim()) return notify('Please write a short review first');
    dispatch({
      type: 'ADD_REVIEW',
      review: {
        id: Date.now(),
        product: product.name,
        customer: state.user.signedIn ? state.user.name : 'Guest User',
        rating: reviewRating,
        comment: reviewText.trim(),
        date: todayLabel(),
        status: 'Pending',
      },
    });
    setReviewText('');
    notify('Thanks! Your review is waiting for moderation.');
  };

  return (
    <div className="sf-detail-page">
      <div className="container sf-breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span>
      </div>

      <div className="container sf-detail-grid">
        <div className="sf-detail-media">
          <img src={product.image} alt={product.name} />
          <div className="sf-detail-thumbs">
            <img src={product.image} alt={`${product.name} view 1`} className="active" />
            <img src={product.image} alt={`${product.name} view 2`} />
            <img src={product.image} alt={`${product.name} view 3`} />
          </div>
          <div className="sf-detail-media-note"><ShieldCheck size={15} /> Representative product photo · exact cut prepared on order</div>
        </div>

        <div className="sf-detail-info">
          <div className="row wrap" style={{ gap: 8 }}>
            {product.badge && <span className="badge badge-red">{product.badge}</span>}
            {product.prebook && <span className="badge badge-amber"><Snowflake size={12} /> Pre-book item</span>}
            <span className="badge badge-green"><BadgeCheck size={12} /> Fresh-cut</span>
          </div>
          <h1>{product.name}</h1>
          <div className="row wrap">
            <Rating value={product.rating} showValue count={product.reviews} />
            <span className="subtle">· SKU {product.sku}</span>
          </div>
          <p className="sf-detail-desc">{product.description}</p>

          <div className="sf-option-group">
            <label>Pack size</label>
            <div className="sf-option-row">
              {product.weights.map((option) => (
                <button
                  key={option.label}
                  className={`sf-option${weight === option.label ? ' active' : ''}`}
                  onClick={() => setWeight(option.label)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {product.cutting.length > 0 && (
            <div className="sf-option-group">
              <div className="row-between" style={{ marginBottom: 10 }}>
                <label style={{ margin: 0 }}>Cutting style <span className="subtle">· prepared by our butchers</span></label>
                {cutting && <button type="button" className="sf-link-button" onClick={() => setCutting('')}>Clear</button>}
              </div>
              <div className="sf-option-row">
                {product.cutting.map((option) => (
                  <button
                    key={option.name}
                    className={`sf-option${cutting === option.name ? ' active' : ''}`}
                    onClick={() => setCutting(option.name)}
                  >
                    {option.name}
                    {option.extra > 0 && <small>+₹{option.extra}</small>}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="sf-detail-purchase">
            <div>
              <div className="sf-price"><b>{money(price)}</b><s>{money(Math.round(product.mrp * (product.weights.find((w) => w.label === weight)?.multiplier || 1)))}</s></div>
              <span className="subtle">per {weight}</span>
            </div>
            <div className="sf-qty sf-qty-lg">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease"><Minus size={15} /></button>
              <b>{quantity}</b>
              <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} aria-label="Increase"><Plus size={15} /></button>
            </div>
            <button className="btn btn-lg" onClick={addToCart} disabled={product.stock <= 0}>
              <ShoppingBag size={17} /> Add to cart
            </button>
            <button
              className={`icon-btn${wished ? ' active' : ''}`}
              onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}
              aria-label="Toggle wishlist"
            >
              <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="sf-detail-delivery">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                notify(zone ? `Delivery available in ${zone.area}` : 'Pincode not serviceable yet');
              }}
            >
              <MapPin size={16} />
              <input
                value={pincode}
                onChange={(event) => setPincode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Check delivery at your pincode"
              />
              <button type="submit">Check</button>
            </form>
            <div className="sf-delivery-points">
              <span><Truck size={14} /> Same-day & next-day slots</span>
              <span><Snowflake size={14} /> Insulated cold-chain packing</span>
              <span><PackageCheck size={14} /> Freshness guarantee</span>
            </div>
          </div>

          <div className="sf-detail-tabs">
            <button className={tab === 'description' ? 'active' : ''} onClick={() => setTab('description')}>Details</button>
            <button className={tab === 'reviews' ? 'active' : ''} onClick={() => setTab('reviews')}>Reviews</button>
            <button className={tab === 'delivery' ? 'active' : ''} onClick={() => setTab('delivery')}>Delivery</button>
          </div>

          {tab === 'description' && (
            <div className="sf-detail-tab-body">
              <ul className="sf-check-list">
                {product.highlights.map((item) => <li key={item}><BadgeCheck size={16} /> {item}</li>)}
              </ul>
              <p className="muted" style={{ marginTop: 12 }}>
                Weight mentioned is the approximate net weight after cleaning and cutting. Final invoice is
                based on the actual packed weight.
              </p>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="sf-detail-tab-body">
              {approvedReviews.slice(0, 3).map((review) => (
                <div className="sf-review" key={review.id}>
                  <Rating value={review.rating} />
                  <p>{review.comment}</p>
                  <small className="subtle">{review.customer} · {review.date}</small>
                </div>
              ))}
              <form className="sf-review-form" onSubmit={submitReview}>
                <b>Rate this product</b>
                <div className="sf-star-picker">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className={star <= reviewRating ? 'active' : ''}
                      aria-label={`${star} stars`}
                    >★</button>
                  ))}
                </div>
                <textarea className="textarea" value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="How was the freshness and cut?" />
                <button className="btn btn-sm" type="submit">Submit review</button>
              </form>
            </div>
          )}

          {tab === 'delivery' && (
            <div className="sf-detail-tab-body">
              <p className="muted">
                Same-day delivery is available in Madhapur, Gachibowli, Banjara Hills and Kondapur.
                Fish and seafood are pre-booked before 6 PM for next-morning delivery. Delivery fees
                range from ₹39–₹59 depending on your zone; orders above ₹999 ship free.
              </p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="container sf-section">
          <h2 className="section-title">You may also like</h2>
          <p className="muted" style={{ marginBottom: 22 }}>Recommended from your browsing and this product's category.</p>
          <div className="sf-product-grid">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
