import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../../components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="container sf-not-found">
      <EmptyState
        icon={Compass}
        title="This page wandered off"
        description="The link may be outdated. Let's get you back to something fresh."
        action={<Link to="/" className="btn">Back to home</Link>}
      />
    </div>
  );
}
