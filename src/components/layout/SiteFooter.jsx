import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      ['All products', '/shop'],
      ['Chicken', '/shop?category=chicken'],
      ['Mutton', '/shop?category=mutton'],
      ['Fish & seafood', '/shop?category=fish'],
      ['Pickles', '/shop?category=pickles'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Our standards', '/about'],
      ['Membership', '/membership'],
      ['Track an order', '/orders'],
      ['Become a rider', '/rider-join'],
      ['Operations admin', '/admin'],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="sf-footer">
      <div className="container sf-footer-grid">
        <div>
          <Link to="/" className="sf-brand sf-brand-footer">
            <span className="sf-brand-mark">EN</span>
            <span>
              <b>ELITE</b> NONVEG
              <small>Fresh from the source</small>
            </span>
          </Link>
          <p className="muted" style={{ marginTop: 16, maxWidth: 330 }}>
            Hyderabad's neighbourhood store for fresh meat, seafood and ready-to-cook meals — cleaned,
            cut and delivered with care.
          </p>
          <div className="sf-footer-contact">
            <span><Phone size={14} /> 1800 123 4567</span>
            <span><Mail size={14} /> hello@elitenonveg.com</span>
            <span><MapPin size={14} /> Madhapur, Hyderabad · 500081</span>
          </div>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h4>{column.title}</h4>
            <ul className="sf-footer-links">
              {column.links.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4>Trust & quality</h4>
          <div className="sf-footer-trust">
            <span><ShieldCheck size={16} /> FSSAI compliant kitchen</span>
            <span><ShieldCheck size={16} /> Food-grade packaging</span>
            <span><ShieldCheck size={16} /> Cold-chain delivery</span>
          </div>
          <div className="sf-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>
          </div>
        </div>
      </div>
      <div className="container sf-footer-bottom">
        <span>© {new Date().getFullYear()} Elite Nonveg. Interactive prototype — no live payments.</span>
        <span>Privacy policy · Terms of service · Refund policy</span>
      </div>
    </footer>
  );
}
