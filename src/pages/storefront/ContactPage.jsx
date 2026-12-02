import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../../app/ToastContext';
import { InputField, TextAreaField } from '../../components/ui/Fields';

export default function ContactPage() {
  const notify = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const submit = (event) => {
    event.preventDefault();
    notify('Thank you! Your message has been received. Our team will contact you soon.');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="sf-contact-page">
      <div className="sf-page-banner">
        <div className="container">
          <div className="eyebrow">Get in touch</div>
          <h1>Contact Us</h1>
          <p>Questions about orders, bulk supply, or custom cuts? We&apos;re here to help.</p>
        </div>
      </div>

      <div className="container sf-contact-grid sf-section">
        <div className="panel sf-contact-info">
          <h2 className="panel-title">Contact Information</h2>
          <p className="muted">Elite Non-Veg is one of the best online markets providing fresh fish, chicken, mutton, crabs, prawns etc. at reasonable market price.</p>
          <div className="sf-contact-cards">
            <div className="sf-contact-card"><span><MapPin size={18} /></span><div><b>Registered Office</b><p>Kandikal Bhoiguda, Hyderabad</p></div></div>
            <div className="sf-contact-card"><span><Phone size={18} /></span><div><b>Call us</b><p><a href="tel:8886522260">8886522260</a><br /><a href="tel:9010662089">9010662089</a></p></div></div>
            <div className="sf-contact-card"><span><Mail size={18} /></span><div><b>Email</b><p><a href="mailto:contact@elitenonveg.com">contact@elitenonveg.com</a></p></div></div>
          </div>
          <div className="sf-contact-hours panel-soft">
            <b>Delivery Hours</b>
            <p className="muted">Same-day delivery on eligible orders. Free shipping on orders above Rs.699.</p>
          </div>
        </div>

        <form className="panel sf-contact-form" onSubmit={submit}>
          <h2 className="panel-title">Send us a message</h2>
          <div className="grid2">
            <InputField label="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <InputField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <InputField label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          </div>
          <TextAreaField label="Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          <button className="btn" type="submit"><Send size={16} /> Send message</button>
        </form>
      </div>
    </div>
  );
}
