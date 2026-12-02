import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../app/ToastContext';
import { InputField } from '../../components/ui/Fields';

export default function LostPasswordPage() {
  const notify = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    notify('Password reset link sent (demo). Check your email.');
  };

  return (
    <div className="sf-auth-page">
      <div className="sf-auth-card panel">
        <div className="eyebrow">My account</div>
        <h1 className="section-title">Lost your password?</h1>
        <p className="muted">Please enter your username or email address. You will receive a link to create a new password via email.</p>
        {sent ? (
          <div className="sf-inline-note" style={{ marginTop: 20 }}>Password reset email has been sent (demo mode).</div>
        ) : (
          <form onSubmit={submit} className="sf-auth-form">
            <InputField label="Username or email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button className="btn btn-block" type="submit">Reset password</button>
          </form>
        )}
        <div style={{ marginTop: 16 }}><Link to="/account" className="en-link">← Back to login</Link></div>
      </div>
    </div>
  );
}
