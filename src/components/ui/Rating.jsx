import { Star } from 'lucide-react';

export default function Rating({ value = 5, size = 13, showValue = false, count }) {
  return (
    <span className="row" style={{ gap: 5 }}>
      <span className="stars" aria-label={`${value} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={size} opacity={star <= Math.round(value) ? 1 : 0.22} />
        ))}
      </span>
      {showValue && <b style={{ fontSize: 12 }}>{Number(value).toFixed(1)}</b>}
      {count !== undefined && <span className="subtle">({count})</span>}
    </span>
  );
}
