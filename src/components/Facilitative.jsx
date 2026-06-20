import { Link } from 'react-router-dom';
import { Building2, MapPin, Laptop, ArrowRight } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { DELIVERY_MODES } from '../data';

const ICONS = { Online: Laptop, 'On-site': Building2, 'Off-site': MapPin };

export default function Facilitative() {
  const [ref, inView] = useReveal();

  return (
    <section id="facilitative" style={{ background: 'var(--forest-pale)', paddingTop: 150, paddingBottom: 100 }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} id="fac-grid">
          <div>
            <div className="eyebrow" style={{ color: 'var(--forest)', marginBottom: 18 }}>
              Track Two — For Companies & HR Teams
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', marginBottom: 22, color: 'var(--navy)' }}>
              Facilitative Training, built around your team's exact need.
            </h2>
            <p style={{ color: 'var(--ink-soft)', fontSize: 16.5, lineHeight: 1.8, marginBottom: 28 }}>
              Need to retrain your staff? Want to upskill your team on something entirely new?
              Tell us what your organisation needs — in any sector — and we'll design and deliver
              the training, on your terms.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              {DELIVERY_MODES.map((mode, i) => {
                const Icon = ICONS[mode.title];
                return (
                  <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12, background: 'var(--forest)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Icon size={20} color="white" />
                    </div>
                    <div>
                      <strong style={{ fontSize: 15.5, color: 'var(--navy)' }}>{mode.title}</strong>
                      <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', marginTop: 2 }}>{mode.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link to="/contact" className="btn" style={{ background: 'var(--forest)', color: 'white' }}>
              Request Corporate Training <ArrowRight size={17} />
            </Link>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 24, overflow: 'hidden',
              boxShadow: '0 30px 60px -20px rgba(52,80,58,0.35)',
            }}>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=900&auto=format&fit=crop"
                alt="Corporate training session"
                style={{ width: '100%', height: 460, objectFit: 'cover' }}
              />
            </div>
            <div style={{
              position: 'absolute', bottom: -24, left: -24, background: 'white',
              borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
              maxWidth: 240,
            }} id="fac-badge">
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: 26, fontWeight: 700, color: 'var(--forest)' }}>
                Any Sector
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', marginTop: 2 }}>
                We design the curriculum around your industry, not a generic template.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #fac-grid { grid-template-columns: 1fr !important; }
          #fac-badge { position: static !important; margin-top: 20px; max-width: 100% !important; }
        }
      `}</style>
    </section>
  );
}
