/** Consistent status pill for orders, stock, reviews and integrations. */
const TONES = {
  New: 'badge-red',
  Pending: 'badge-amber',
  Accepted: 'badge-green',
  Packing: 'badge-amber',
  'Ready for dispatch': 'badge-amber',
  'Out for delivery': 'badge-red',
  Delivered: 'badge-green',
  Cancelled: 'badge',
  Active: 'badge-green',
  Verified: 'badge-green',
  Approved: 'badge-green',
  Published: 'badge-green',
  Paused: 'badge-amber',
  Draft: 'badge',
  Scheduled: 'badge-amber',
  'On shift': 'badge-green',
  Available: 'badge-green',
  'Off shift': 'badge',
  'Drop-off': 'badge-red',
  'Follow-up Sent': 'badge-amber',
  Low: 'badge-red',
};

export default function StatusBadge({ value, tone, dot = false }) {
  const className = tone || TONES[value] || 'badge';
  return (
    <span className={`badge ${className}`}>
      {dot && <span className="dot" />}
      {value}
    </span>
  );
}
