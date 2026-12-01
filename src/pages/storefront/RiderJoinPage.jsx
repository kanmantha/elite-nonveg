import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Bike, FileCheck2, MapPin, Phone, ShieldCheck, Wallet } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import { InputField, SelectField, TextAreaField } from '../../components/ui/Fields';
import { DELIVERY_ZONES } from '../../data/categories';

const EMPTY = {
  name: '',
  phone: '',
  city: 'Hyderabad',
  pincode: '',
  vehicle: 'Bike',
  vehicleNumber: '',
  experience: 'Less than 1 year',
  kycType: 'Aadhaar',
  kycNumber: '',
  availability: 'Morning & evening',
  note: '',
};

const STEPS = [
  { icon: Phone, title: 'Share your details', body: 'Name, contact and the area you want to deliver in.' },
  { icon: Bike, title: 'Tell us about your vehicle', body: 'Bike or scooter details and delivery experience.' },
  { icon: FileCheck2, title: 'Submit KYC', body: 'Government ID and address proof for verification.' },
  { icon: ShieldCheck, title: 'Onboarding & training', body: 'Cold-chain handling, packing and delivery etiquette.' },
];

export default function RiderJoinPage() {
  const { dispatch } = useStore();
  const notify = useToast();
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (form.phone.replace(/\D/g, '').length !== 10) return notify('Enter a valid 10-digit mobile number');
    if (form.kycNumber.trim().length < 6) return notify('Enter a valid KYC document number');
    dispatch({
      type: 'UPSERT',
      collection: 'riders',
      item: {
        id: Date.now(),
        name: form.name,
        phone: form.phone,
        vehicle: `${form.vehicle} · ${form.vehicleNumber}`,
        city: form.city,
        status: 'Available',
        orders: 0,
        rating: 5,
        kyc: 'Pending',
      },
    });
    dispatch({
      type: 'PUSH_NOTIFICATION',
      notification: {
        id: Date.now(),
        title: 'Rider application received',
        body: `${form.name}'s application is pending KYC verification.`,
        time: 'Just now',
        read: false,
      },
    });
    setSubmitted(true);
    notify('Application submitted — KYC is pending review');
  };

  return (
    <div className="sf-rider-join-page">
      <section className="sf-rider-hero">
        <div className="container sf-rider-hero-grid">
          <div>
            <div className="eyebrow">Delivery partner program</div>
            <h1>Ride with Elite.<br /><em>Earn on your schedule.</em></h1>
            <p>
              We are looking for reliable delivery partners in Hyderabad who care about fresh food as
              much as we do. Flexible slots, steady orders and a supportive operations team.
            </p>
            <div className="sf-rider-perks">
              <span><Wallet size={16} /> Weekly payouts</span>
              <span><MapPin size={16} /> Local routes</span>
              <span><BadgeCheck size={16} /> Paid training</span>
            </div>
          </div>
          <div className="sf-rider-hero-card">
            <Bike size={32} />
            <b>Same-day. Next-day. Your day.</b>
            <p>Choose morning or evening windows and get assigned orders near your pincode.</p>
            <Link to="/rider" className="btn btn-dark btn-sm">Preview rider module</Link>
          </div>
        </div>
      </section>

      <section className="container sf-section">
        <div className="sf-join-steps">
          {STEPS.map((step, index) => (
            <div key={step.title} className="sf-join-step">
              <span className="sf-step-number">0{index + 1}</span>
              <span className="sf-join-step-icon"><step.icon size={18} /></span>
              <b>{step.title}</b>
              <p className="muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container sf-section sf-join-form-section">
        <div className="sf-join-form-card panel">
          {submitted ? (
            <div className="sf-join-success">
              <span><BadgeCheck size={34} /></span>
              <h2 className="section-title">Application received</h2>
              <p className="muted">Thanks {form.name}. Our operations team will verify your KYC and contact you on {form.phone}.</p>
              <button className="btn btn-outline" onClick={() => { setForm(EMPTY); setSubmitted(false); }}>Submit another application</button>
            </div>
          ) : (
            <>
              <div className="sf-page-heading">
                <div className="eyebrow">Rider application</div>
                <h2 className="section-title">Join the delivery team</h2>
                <p className="muted">Fields marked * are required. This is a demo form — documents are not uploaded.</p>
              </div>
              <form className="sf-join-form" onSubmit={submit}>
                <InputField label="Full name *" value={form.name} onChange={(event) => set('name', event.target.value)} required />
                <InputField label="Mobile number *" value={form.phone} onChange={(event) => set('phone', event.target.value.replace(/\D/g, '').slice(0, 10))} required />
                <SelectField label="City *" value={form.city} onChange={(event) => set('city', event.target.value)} options={['Hyderabad', 'Secunderabad']} />
                <SelectField
                  label="Your delivery pincode *"
                  value={form.pincode}
                  onChange={(event) => set('pincode', event.target.value)}
                  options={[{ value: '', label: 'Select area pincode' }, ...DELIVERY_ZONES.map((zone) => ({ value: zone.pincode, label: `${zone.pincode} · ${zone.area}` }))]}
                  required
                />
                <SelectField label="Vehicle *" value={form.vehicle} onChange={(event) => set('vehicle', event.target.value)} options={['Bike', 'Scooter', 'Bicycle']} />
                <InputField label="Vehicle number *" value={form.vehicleNumber} onChange={(event) => set('vehicleNumber', event.target.value.toUpperCase())} placeholder="TS09 AB 1234" required />
                <SelectField label="Delivery experience" value={form.experience} onChange={(event) => set('experience', event.target.value)} options={['Less than 1 year', '1–2 years', '2–5 years', '5+ years']} />
                <SelectField label="Availability" value={form.availability} onChange={(event) => set('availability', event.target.value)} options={['Morning & evening', 'Morning only', 'Evening only', 'Weekends']} />
                <SelectField label="KYC document type *" value={form.kycType} onChange={(event) => set('kycType', event.target.value)} options={['Aadhaar', 'PAN', 'Voter ID', 'Driving licence']} />
                <InputField label="KYC document number *" value={form.kycNumber} onChange={(event) => set('kycNumber', event.target.value)} required />
                <TextAreaField label="Anything else we should know?" className="span-2" value={form.note} onChange={(event) => set('note', event.target.value)} placeholder="Preferred routes, nearby landmarks, etc." />
                <div className="span-2 sf-join-submit">
                  <label className="checkline">
                    <input type="checkbox" required /> I agree to the background check and cold-chain handling training.
                  </label>
                  <button className="btn btn-lg" type="submit">Submit application</button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
