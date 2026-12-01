import { useState } from 'react';
import { Check, Star, X } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Rating from '../../components/ui/Rating';
import StatusBadge from '../../components/ui/StatusBadge';

export default function AdminReviewsPage() {
  const { state, dispatch } = useStore();
  const notify = useToast();
  const [filter, setFilter] = useState('Pending');

  const reviews = state.reviews.filter((review) => filter === 'All' || review.status === filter);

  const moderate = (id, status) => {
    dispatch({ type: 'SET_REVIEW_STATUS', id, status });
    notify(`Review ${status.toLowerCase()}`);
  };

  return (
    <div className="ad-reviews-page">
      <div className="ad-page-head">
        <div>
          <div className="eyebrow">Reputation</div>
          <h1 className="ad-page-title">Reviews & comments</h1>
          <p className="muted">Approve customer feedback before it appears on product pages.</p>
        </div>
      </div>

      <div className="ad-tabs">
        {['Pending', 'Approved', 'Rejected', 'All'].map((option) => (
          <button key={option} className={filter === option ? 'active' : ''} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>

      <div className="ad-review-list">
        {reviews.length === 0 && <div className="empty"><Star size={24} /><b>No {filter.toLowerCase()} reviews</b></div>}
        {reviews.map((review) => (
          <article className="panel ad-review-card" key={review.id}>
            <div className="row-between wrap">
              <div>
                <b>{review.product}</b>
                <div className="subtle">{review.customer} · {review.date}</div>
              </div>
              <div className="row wrap">
                <Rating value={review.rating} showValue />
                <StatusBadge value={review.status} />
              </div>
            </div>
            <p className="ad-review-text">“{review.comment}”</p>
            <div className="ad-row-actions">
              {review.status !== 'Approved' && (
                <button className="btn btn-sm" onClick={() => moderate(review.id, 'Approved')}><Check size={14} /> Approve</button>
              )}
              {review.status !== 'Rejected' && (
                <button className="btn btn-sm btn-outline" onClick={() => moderate(review.id, 'Rejected')}><X size={14} /> Reject</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
