import { GraduationCap, Award } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { FACILITATORS } from '../data';

export default function Facilitators() {
  const [ref, inView] = useReveal();

  return (
    <section id="facilitators" style={{ background: 'var(--navy)', paddingTop: 150, paddingBottom: 100, color: 'white' }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 60px' }}>
          <div className="eyebrow" style={{ color: 'var(--amber)', justifyContent: 'center', marginBottom: 16 }}>
            <GraduationCap size={15} /> Our Facilitators
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 38px)', marginBottom: 16 }}>
            Trained by people who've actually done the work
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.7 }}>
            Our programmes are designed and delivered alongside seasoned consultants and
            academics with real, verifiable standing in their fields.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} id="fc-grid">
          {FACILITATORS.map(f => (
            <div key={f.id} style={{
              background: 'var(--navy-light)', borderRadius: 22, padding: 32,
              border: '1px solid rgba(255,255,255,0.1)',
            }}>
              <div style={{
                width: 84, height: 84, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--amber-pale), var(--amber))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 22, fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 700,
                color: 'var(--navy)',
              }}>
                {f.name.split(' ').map(w => w[0]).filter(c => /[A-Z]/.test(c)).slice(0, 2).join('')}
              </div>

              <h4 style={{ fontSize: 18, marginBottom: 6, lineHeight: 1.3 }}>{f.name}</h4>
              <div style={{ fontSize: 13.5, color: 'var(--amber)', fontWeight: 600, marginBottom: 10, lineHeight: 1.5 }}>
                {f.title}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5,
                color: 'rgba(255,255,255,0.6)', marginBottom: 16,
              }}>
                <Award size={13} /> {f.credentials}
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                {f.bio}
              </p>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: 13, marginTop: 40 }}>
          More facilitators are added regularly as our partner network grows.
        </p>
      </div>

      <style>{`
        @media (max-width: 980px) {
          #fc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
