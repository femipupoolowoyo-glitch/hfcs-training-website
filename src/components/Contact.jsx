import { Phone, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import { HOTLINES, CONTACT_EMAIL } from '../data';

export default function Contact() {
  const [ref, inView] = useReveal();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" style={{ background: 'var(--amber-pale)', paddingTop: 150, paddingBottom: 100 }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 50 }} id="contact-grid">
          <div>
            <div className="eyebrow" style={{ color: 'var(--amber-dark)', marginBottom: 18 }}>Get In Touch</div>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 38px)', marginBottom: 20, color: 'var(--navy)' }}>
              Tell us what your team needs.
            </h2>
            <p style={{ color: 'var(--ink-soft)', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
              Whether it's a corporate retraining programme, a question about a self-paced
              course, or you just want to join one of our free WhatsApp groups — reach out.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, background: 'var(--navy)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Phone size={17} color="var(--amber)" />
                </div>
                <span style={{ fontSize: 15 }}><strong>Hotlines:</strong> {HOTLINES.join(' · ')}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, background: 'var(--navy)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Mail size={17} color="var(--amber)" />
                </div>
                <span style={{ fontSize: 15 }}>{CONTACT_EMAIL}</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: 24, padding: 40 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%', background: 'var(--forest-pale)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
                }}>
                  <Send size={26} color="var(--forest)" />
                </div>
                <h4 style={{ fontSize: 19, marginBottom: 8 }}>Message sent</h4>
                <p style={{ color: 'var(--ink-soft)', fontSize: 14.5 }}>We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <Field label="Full Name" type="text" required />
                <Field label="Company (if applicable)" type="text" />
                <Field label="Email" type="email" required />
                <div>
                  <label style={labelStyle}>What do you need help with?</label>
                  <select required style={inputStyle}>
                    <option value="">Select an option</option>
                    <option>Corporate / Facilitative Training</option>
                    <option>Self-Paced Course Enquiry</option>
                    <option>Free WhatsApp/Telegram Course</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea required rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn btn-amber" style={{ marginTop: 8 }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

const labelStyle = {
  display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 7, color: 'var(--navy)',
};

const inputStyle = {
  width: '100%', padding: '12px 14px', borderRadius: 10,
  border: '1.5px solid var(--line)', fontSize: 14.5, fontFamily: 'inherit',
  background: 'var(--cream)',
};

function Field({ label, ...props }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input style={inputStyle} {...props} />
    </div>
  );
}
