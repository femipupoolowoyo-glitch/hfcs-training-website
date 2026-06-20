import { Link } from 'react-router-dom';
import { MessageCircle, Building2, GraduationCap, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import useReveal from '../hooks/useReveal';

const TRACKS = [
  {
    icon: MessageCircle,
    eyebrow: 'Track One — Always Free',
    title: 'Free Short Courses',
    desc: 'Short, catchy courses delivered on WhatsApp and Telegram — no fees, no friction.',
    to: '/free-courses',
    color: 'var(--amber)',
    bg: 'var(--amber-pale)',
  },
  {
    icon: Building2,
    eyebrow: 'Track Two — For Companies',
    title: 'Corporate / Facilitative Training',
    desc: 'Retrain or upskill your staff in any sector — delivered online, on-site, or off-site.',
    to: '/corporate-training',
    color: 'var(--forest)',
    bg: 'var(--forest-pale)',
  },
  {
    icon: GraduationCap,
    eyebrow: 'Track Three — Learn Anytime',
    title: 'Self-Paced Professional Courses',
    desc: 'Pay once, get full access to course material, videos, and exams — at your own pace.',
    to: '/self-paced-courses',
    color: 'var(--navy)',
    bg: 'var(--navy-pale)',
  },
];

export default function HomePage() {
  const [ref, inView] = useReveal();

  return (
    <>
      <Hero />

      <section style={{ background: 'var(--cream)', padding: '90px 0' }}>
        <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 50px' }}>
            <div className="eyebrow" style={{ color: 'var(--amber-dark)', justifyContent: 'center', marginBottom: 16 }}>
              Three Ways To Learn With Us
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 38px)' }}>
              Pick the training track that fits you.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} id="track-grid">
            {TRACKS.map((t, i) => {
              const Icon = t.icon;
              return (
                <Link key={i} to={t.to} className="track-card" style={{
                  display: 'block', background: 'white', borderRadius: 20, padding: 32,
                  border: '1px solid var(--line)', transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}>
                  <div style={{
                    width: 54, height: 54, borderRadius: 14, background: t.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22,
                  }}>
                    <Icon size={26} color={t.color} />
                  </div>
                  <div className="eyebrow" style={{ color: t.color, marginBottom: 12, fontSize: 11.5 }}>
                    {t.eyebrow}
                  </div>
                  <h3 style={{ fontSize: 19, marginBottom: 10 }}>{t.title}</h3>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', lineHeight: 1.65, marginBottom: 18 }}>
                    {t.desc}
                  </p>
                  <span style={{ fontSize: 14, fontWeight: 700, color: t.color, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    Learn more <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <style>{`
          .track-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px -16px rgba(22,33,61,0.15); }
          @media (max-width: 900px) {
            #track-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      <Testimonials />
    </>
  );
}
