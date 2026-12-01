import { PackageOpen } from 'lucide-react';

export default function EmptyState({ icon: Icon = PackageOpen, title, description, action }) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Icon size={24} />
      </span>
      <strong>{title}</strong>
      {description && <p className="muted" style={{ maxWidth: 380 }}>{description}</p>}
      {action}
    </div>
  );
}
