import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { PAID_COURSES, CONTACT_EMAIL, BANK_DETAILS } from '../data';

const IMG_MAP = {
  hse: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=500&auto=format&fit=crop',
  food: 'https://images.unsplash.com/photo-1556909212-d5b65c8cc9af?q=80&w=500&auto=format&fit=crop',
  pm: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=500&auto=format&fit=crop',
  hr: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=500&auto=format&fit=crop',
  finance: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=500&auto=format&fit=crop',
  warehouse: 'https://images.unsplash.com/photo-1553413077-190083ec01ff?q=80&w=500&auto=format&fit=crop',
};

function formatNaira(n) {
  return '₦' + n.toLocaleString();
}

export default function SelfPaced() {
  const [ref, inView] = useReveal();
  const [modalCourse, setModalCourse] = useState(null);

  return (
    <section id="self-paced" style={{ background: 'var(--cream)', paddingTop: 150, paddingBottom: 100 }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
          <div className="eyebrow" style={{ color: 'var(--amber-dark)', justifyContent: 'center', marginBottom: 16 }}>
            Track Three — Learn On Your Own Schedule
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 38px)', marginBottom: 16 }}>
            Self-Paced Professional Courses
          </h2>
          <p style={{ color: 'var(--ink-soft)', fontSize: 16, lineHeight: 1.7 }}>
            Pay once, get full access to course materials, videos, and exams — work through
            them at your own convenience, then earn your certificate.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} id="pc-grid">
          {PAID_COURSES.map(course => (
            <div key={course.id} className="pc-card" style={{
              background: 'white', borderRadius: 20, overflow: 'hidden',
              border: '1px solid var(--line)', transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}>
              <div style={{ height: 170, overflow: 'hidden' }}>
                <img src={IMG_MAP[course.image]} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: 24 }}>
                <span style={{
                  fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
                  color: 'var(--amber-dark)', background: 'var(--amber-pale)', padding: '4px 10px',
                  borderRadius: 999,
                }}>{course.category}</span>
                <h4 style={{ fontSize: 18, margin: '14px 0 8px', lineHeight: 1.3 }}>{course.title}</h4>
                <p style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: 18 }}>
                  {course.brief}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 19, color: 'var(--navy)' }}>
                    {formatNaira(course.fee)}
                  </span>
                  <button onClick={() => setModalCourse(course)} className="btn btn-outline" style={{ padding: '9px 16px', fontSize: 13.5 }}>
                    Enroll <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalCourse && (
        <RegistrationModal course={modalCourse} onClose={() => setModalCourse(null)} />
      )}

      <style>{`
        .pc-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px -16px rgba(22,33,61,0.15); }
        @media (max-width: 980px) {
          #pc-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          #pc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function RegistrationModal({ course, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(22,33,61,0.55)', zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }} onClick={onClose}>
      <div
        style={{
          background: 'white', borderRadius: 22, maxWidth: 560, width: '100%',
          maxHeight: '88vh', overflowY: 'auto', padding: 36, position: 'relative',
        }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: 24, right: 24 }}>
          <X size={22} />
        </button>

        <div className="eyebrow" style={{ color: 'var(--amber-dark)', marginBottom: 10 }}>Registration</div>
        <h3 style={{ fontSize: 22, marginBottom: 6 }}>{course.title}</h3>
        <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginBottom: 28 }}>
          Course fee: <strong style={{ color: 'var(--navy)' }}>{formatNaira(course.fee)}</strong>
        </p>

        <Step number={1} title="Download & complete the registration form">
          <a href="#" className="btn btn-outline" style={{ fontSize: 13.5, padding: '9px 18px', marginBottom: 10 }}>
            Download Registration Form (PDF)
          </a>
          <p>
            Fill and submit it to <strong>{CONTACT_EMAIL}</strong>. By submitting, you agree to our{' '}
            <a href="#" style={{ textDecoration: 'underline' }}>terms and conditions</a>.
          </p>
        </Step>

        <Step number={2} title="Make payment">
          <p style={{ marginBottom: 6 }}>Transfer the course fee to:</p>
          <div style={{ background: 'var(--navy-pale)', borderRadius: 12, padding: 16, fontSize: 14 }}>
            <div><strong>{BANK_DETAILS.accountName}</strong></div>
            <div>{BANK_DETAILS.bank}</div>
            <div>Account Number: <strong>{BANK_DETAILS.accountNumber}</strong></div>
          </div>
          <p style={{ marginTop: 10, fontSize: 13.5, fontStyle: 'italic' }}>
            Please include "{course.title}" in your payment description.
          </p>
        </Step>

        <Step number={3} title="Send your proof of payment">
          <p>
            Email your proof of payment and filled registration form to{' '}
            <strong>{CONTACT_EMAIL}</strong>.
          </p>
        </Step>

        <div style={{ background: 'var(--forest-pale)', borderRadius: 14, padding: 18, marginTop: 24, fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.7 }}>
          Once your payment and form are confirmed, we'll email your student profile login
          details. A certificate of completion is issued after the final exam and at least
          75% completion of assigned tasks and videos. Best of luck on your journey!
        </div>
      </div>
    </div>
  );
}

function Step({ number, title, children }) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 22 }}>
      <div style={{
        width: 30, height: 30, borderRadius: '50%', background: 'var(--navy)', color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
        fontSize: 14, flexShrink: 0,
      }}>{number}</div>
      <div>
        <strong style={{ fontSize: 15, display: 'block', marginBottom: 6 }}>{title}</strong>
        <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.65 }}>{children}</div>
      </div>
    </div>
  );
}
