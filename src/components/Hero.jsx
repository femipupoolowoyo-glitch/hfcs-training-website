import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';

const SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=900&auto=format&fit=crop',
    label: 'Corporate Training',
  },
  {
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=900&auto=format&fit=crop',
    label: 'Hands-On Workshops',
  },
  {
    img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=900&auto=format&fit=crop',
    label: 'Self-Paced Learning',
  },
];

const STATS = [
  { value: '3', label: 'Training Tracks' },
  { value: '8+', label: 'Sectors Covered' },
  { value: '100%', label: 'Certified on Completion' },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{
      position: 'relative',
      background: 'var(--navy)',
      overflow: 'hidden',
      paddingTop: 140,
      paddingBottom: 80,
    }}>
      {/* decorative texture */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.06,
        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
        backgroundSize: '28px 28px',
      }} />
      <div style={{
        position: 'absolute', top: -120, right: -120, width: 420, height: 420,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,128,46,0.25), transparent 70%)',
      }} />

      <div className="container" style={{
        position: 'relative', zIndex: 2,
        display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 60, alignItems: 'center',
      }} id="hero-grid">
        <div>
          <div className="eyebrow" style={{ color: 'var(--amber)', marginBottom: 20 }}>
            Empowering Africa's Workforce
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 5vw, 56px)', color: 'white', marginBottom: 22 }}>
            Skills training built for{' '}
            <span style={{ color: 'var(--amber)', fontStyle: 'italic' }}>real careers</span>{' '}
            and real companies.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.7, maxWidth: 480, marginBottom: 34 }}>
            HFCS Training Institute delivers free community courses, contracted corporate
            retraining, and self-paced professional certifications — across Admin, Finance,
            HR, ICT, Engineering, Hospitality, and more.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/corporate-training" className="btn btn-amber">
              Train Your Team <ArrowRight size={17} />
            </Link>
            <Link to="/self-paced-courses" className="btn btn-ghost-light">
              <PlayCircle size={17} /> Explore Courses
            </Link>
          </div>

          <div style={{ display: 'flex', gap: 36, marginTop: 56, flexWrap: 'wrap' }}>
            {STATS.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 30, fontWeight: 700, color: 'var(--amber)' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* image stack with auto-rotating slides */}
        <div style={{ position: 'relative', height: 480 }} id="hero-visual">
          <div style={{
            position: 'absolute', top: '6%', left: '8%', width: '84%', height: '88%',
            borderRadius: 28, border: '1.5px solid rgba(255,255,255,0.15)',
          }} />
          {SLIDES.map((slide, i) => (
            <div
              key={i}
              style={{
                position: 'absolute', inset: 0,
                opacity: active === i ? 1 : 0,
                transform: active === i ? 'scale(1)' : 'scale(1.04)',
                transition: 'opacity 1s ease, transform 1.2s ease',
              }}
            >
              <div style={{
                width: '100%', height: '100%', borderRadius: 24, overflow: 'hidden',
                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.5)',
                position: 'relative',
              }}>
                <img src={slide.img} alt={slide.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, transparent 50%, rgba(22,33,61,0.85) 100%)',
                }} />
                <div style={{
                  position: 'absolute', bottom: 20, left: 20, color: 'white',
                  fontWeight: 700, fontSize: 15,
                }}>
                  {slide.label}
                </div>
              </div>
            </div>
          ))}

          <div style={{
            position: 'absolute', bottom: -16, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: 8, zIndex: 5,
          }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: active === i ? 26 : 8, height: 8, borderRadius: 4,
                  background: active === i ? 'var(--amber)' : 'rgba(255,255,255,0.4)',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hero-grid { grid-template-columns: 1fr !important; }
          #hero-visual { height: 340px !important; margin-top: 20px; }
        }
      `}</style>
    </section>
  );
}
