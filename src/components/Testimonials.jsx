import { Quote } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [ref, inView] = useReveal();

  return (
    <section style={{ background: 'var(--navy-pale)', padding: '100px 0' }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 56px' }}>
          <div className="eyebrow" style={{ color: 'var(--amber-dark)', justifyContent: 'center', marginBottom: 16 }}>
            What Learners Say
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 36px)' }}>Testimonials</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} id="t-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: 'white', borderRadius: 20, padding: '30px 32px',
              border: '1px solid var(--line)',
            }}>
              <Quote size={26} color="var(--amber)" style={{ marginBottom: 14 }} />
              <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--ink)', marginBottom: 20, fontStyle: 'italic' }}>
                "{t.quote}"
              </p>
              <div>
                <strong style={{ fontSize: 14.5 }}>{t.name}</strong>
                <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          #t-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
