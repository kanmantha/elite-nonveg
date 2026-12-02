import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="en-footer">
      <div className="container en-footer-grid">
        <div className="en-footer-brand-col">
          <Link to="/" className="en-brand en-brand-footer">
            <span className="en-brand-icon">EN</span>
            <span className="en-brand-text"><b>ELITE</b><span>NON-VEG</span></span>
          </Link>
          <p>Elite Non-Veg is one of best online market in providing fresh fish, chicken, mutton, crabs, Prawns etc, at reasonable market price. All our non-veg products are hygienic at higher standards.</p>
          <div className="en-footer-socials">
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={16} /></a>
            <a href="https://youtube.com" aria-label="Youtube" target="_blank" rel="noreferrer"><Youtube size={16} /></a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={16} /></a>
          </div>
        </div>

        <div>
          <h4>CONTACT INFO</h4>
          <ul className="en-footer-list">
            <li><MapPin size={14} /> <span><b>REGISTERED OFFICE</b><br />Kandikal Bhoiguda Hyderabad.</span></li>
            <li><Phone size={14} /> <span><a href="tel:8886522260">8886522260</a><br /><a href="tel:9010662089">9010662089</a></span></li>
            <li><Mail size={14} /> <a href="mailto:contact@elitenonveg.com">contact@elitenonveg.com</a></li>
          </ul>
        </div>

        <div>
          <h4>INFORMATION</h4>
          <ul className="en-footer-links">
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact-us">Contact us</Link></li>
            <li><Link to="/about">Privacy Policy</Link></li>
            <li><Link to="/about">Refund Policy</Link></li>
            <li><Link to="/about">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4>QUICK LINKS</h4>
          <ul className="en-footer-links">
            <li><Link to="/account">My account</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/checkout">Checkout</Link></li>
            <li><Link to="/account">My wallet</Link></li>
            <li><Link to="/membership">Membership Plan</Link></li>
            <li><Link to="/compare">Compare</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
      </div>

      <div className="en-footer-bottom">
        <div className="container en-footer-bottom-inner">
          <span>Copyright {new Date().getFullYear()} © elitenonveg.com. All rights reserved.</span>
          <div className="en-footer-bottom-icons">
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={15} /></a>
            <a href="https://youtube.com" aria-label="Youtube" target="_blank" rel="noreferrer"><Youtube size={15} /></a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={15} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
