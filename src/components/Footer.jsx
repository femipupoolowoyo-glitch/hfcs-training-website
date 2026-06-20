import { Link } from 'react-router-dom';
import Logo from './Logo';
import { HOTLINES, CONTACT_EMAIL } from '../data';

const LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Free Courses', to: '/free-courses' },
  { label: 'Corporate Training', to: '/corporate-training' },
  { label: 'Self-Paced Courses', to: '/self-paced-courses' },
  { label: 'Our Facilitators', to: '/facilitators' },
  { label: 'Contact', to: '/contact' },
];

const SOCIALS = [
  { label: 'Facebook', short: 'f' },
  { label: 'Twitter / X', short: 'X' },
  { label: 'YouTube', short: '▶' },
  { label: 'LinkedIn', short: 'in' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0F1729', color: 'rgba(255,255,255,0.7)', padding: '64px 0 28px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 40, marginBottom: 48 }} id="footer-grid">
          <div>
            <Logo light size={42} />
            <p style={{ fontSize: 14.5, lineHeight: 1.7, marginTop: 20, maxWidth: 320 }}>
              Empowering Africa's workforce through free community courses, corporate
              training partnerships, and self-paced professional certification.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              {SOCIALS.map((s, i) => (
                <a key={i} href="#" title={s.label} style={{
                  width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700,
                }}>
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: 15, marginBottom: 18, fontFamily: 'Manrope, sans-serif' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {LINKS.map((l, i) => (
                <Link key={i} to={l.to} style={{ fontSize: 14.5 }}>{l.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: 15, marginBottom: 18, fontFamily: 'Manrope, sans-serif' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14.5 }}>
              <span>Hotlines: {HOTLINES.join(' · ')}</span>
              <span style={{ marginTop: 4 }}>{CONTACT_EMAIL}</span>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          fontSize: 13, color: 'rgba(255,255,255,0.45)',
        }}>
          <span>© 2026 HFCS Training Institute. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          #footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
