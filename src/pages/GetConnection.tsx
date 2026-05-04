import { FormEvent, useState } from 'react';
import { Tag } from '../components/Tag';

const plans = ['Home Broadband - ₹499/month', 'Leased Line - ₹5,999/month', 'Business Broadband - ₹1,499/month', 'FTTH Fiber - ₹799/month', 'Not sure - help me choose'];

export function GetConnection() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', area: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim()) return setError('Name is required.');
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) return setError('Enter a valid 10-digit Indian mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Enter a valid email address.');
    if (!form.service) return setError('Please select a plan.');
    setError('');
    setSuccess(true);
  }

  return (
    <div className="page active">
      <div className="compact-hero">
        <Tag live>24hr Installation</Tag>
        <h1>Get <span className="grad">Connected</span> Today</h1>
        <p className="muted">Fill the form - our team calls within 2 hours to confirm installation.</p>
      </div>
      <div className="container page-bottom">
        <div className="gc-grid">
          <div className="info-panel">
            <div className="perk-list">
              <h3>Why NetVelocity?</h3>
              {['Installation within 24 hours', 'No hidden charges ever', 'Cancel anytime, no lock-in', '30-day money-back guarantee'].map((perk, index) => (
                <div className="perk" key={perk}><div className="perk-ico">{['⚡', '🛡️', '🔄', '💰'][index]}</div><div className="perk-text">{perk}</div></div>
              ))}
            </div>
            <div className="plan-hl">
              <div className="plan-tag">// BEST VALUE</div>
              <div className="plan-name">Fiber Starter</div>
              <div className="plan-price">₹499<span>/mo</span></div>
              <ul className="plan-feats"><li>100 Mbps speed</li><li>Unlimited data</li><li>Free installation</li><li>Free WiFi router</li></ul>
            </div>
            <div className="call-box">
              <p>Prefer to call?</p>
              <div>+91-11-4567-8900</div>
              <small>Mon-Sat · 9am-8pm</small>
            </div>
          </div>
          <div className="form-card">
            {!success ? (
              <form onSubmit={submit}>
                <h2>Request a Connection</h2>
                <div className="form-2col">
                  <div className="form-row"><label>FULL NAME *</label><input className="input" type="text" placeholder="Rahul Sharma" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="form-row"><label>PHONE NUMBER *</label><input className="input" type="tel" placeholder="9876543210" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                </div>
                <div className="form-row"><label>EMAIL ADDRESS *</label><input className="input" type="email" placeholder="rahul@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-row">
                  <label>PLAN INTERESTED IN *</label>
                  <select className="input" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select a plan...</option>
                    {plans.map((plan) => <option key={plan}>{plan}</option>)}
                  </select>
                </div>
                <div className="form-row"><label>YOUR AREA / ADDRESS</label><textarea className="input" rows={3} placeholder="Your locality, landmark, or PIN code..." value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} /></div>
                {error && <div className="err">{error}</div>}
                <button className="btn full submit-main" type="submit">⚡ Get Connection Now →</button>
                <p className="privacy-note">Your data is never shared.</p>
              </form>
            ) : (
              <div className="success-box">
                <div className="success-ico">✅</div>
                <h3>Request Submitted!</h3>
                <p>Our team will call you within <b>2 hours.</b></p>
                <small>Check your email for confirmation.</small>
                <button className="btn-g" onClick={() => { setSuccess(false); setForm({ name: '', phone: '', email: '', service: '', area: '' }); }} type="button">Submit Another Request</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
