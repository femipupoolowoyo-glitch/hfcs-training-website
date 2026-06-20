import { ShieldCheck, Target, Users } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { SECTORS } from '../data';
import PageHeader from './PageHeader';

const PILLARS = [
  { icon: ShieldCheck, title: 'Credible Standards', text: 'Training delivered alongside industry professionals and recognised consultants.' },
  { icon: Target, title: 'Practical Outcomes', text: 'Every course is built around skills that translate directly into workplace performance.' },
  { icon: Users, title: 'Flexible Delivery', text: 'Free community courses, contracted corporate programmes, and self-paced certification — built for how people actually learn.' },
];

export default function About() {
  const [ref, inView] = useReveal();

  return (
    <>
      <PageHeader
        eyebrow="About HFCS"
        title="A training institute built around capability, not just certificates."
        subtitle="Capacity-building and performance-enhancement programmes for individuals and organisations across Nigeria."
      />
      <section style={{ background: 'var(--cream)', padding: '90px 0' }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 60, alignItems: 'start' }} id="about-grid">
          <div>
            <div className="eyebrow" style={{ color: 'var(--amber-dark)', marginBottom: 18 }}>Our Story</div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 22 }}>
              Capacity-building that turns employees into high performers.
            </h2>
            <p style={{ color: 'var(--ink-soft)', fontSize: 16.5, lineHeight: 1.8, marginBottom: 16 }}>
              HFCS Training Institute is a provider of capacity-building and performance-enhancement
              training programmes for individuals and organisations. We design and deliver high-impact
              learning experiences that turn employees into high-performing professionals.
            </p>
            <p style={{ color: 'var(--ink-soft)', fontSize: 16.5, lineHeight: 1.8 }}>
              Our programmes span Administration, Finance, Audit, HR, ICT, Security, Engineering,
              Warehouse & Logistics, Hospitality, and more — delivered through three distinct
              training pathways designed around how our learners actually need to learn.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
              {SECTORS.map((s, i) => (
                <span key={i} style={{
                  background: 'var(--navy-pale)', color: 'var(--navy)',
                  fontSize: 13, fontWeight: 600, padding: '8px 14px', borderRadius: 999,
                }}>{s}</span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} style={{
                  background: 'white', borderRadius: 18, padding: '28px 30px',
                  border: '1px solid var(--line)', display: 'flex', gap: 20,
                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: 14, background: 'var(--navy)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={24} color="var(--amber)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 18, marginBottom: 6 }}>{p.title}</h4>
                    <p style={{ color: 'var(--ink-soft)', fontSize: 15, lineHeight: 1.6 }}>{p.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
    </>
  );
}
