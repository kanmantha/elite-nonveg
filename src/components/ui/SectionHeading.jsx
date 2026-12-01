import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, description, linkTo, linkLabel = 'View all' }) {
  return (
    <div className="sf-section-head">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="muted" style={{ marginTop: 8 }}>{description}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="sf-text-link">
          {linkLabel} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
