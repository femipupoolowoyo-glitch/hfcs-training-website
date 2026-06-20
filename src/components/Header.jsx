import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import { HOTLINES } from '../data';

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Free Courses', to: '/free-courses' },
  { label: 'Corporate Training', to: '/corporate-training' },
  { label: 'Self-Paced Courses', to: '/self-paced-courses' },
  { label: 'Our Facilitators', to: '/facilitators' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkStyle = ({ isActive }) => ({
    fontSize: 14.5, fontWeight: 600,
    color: isActive ? 'var(--amber-dark)' : 'var(--navy)',
  });

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(248,245,239,0.96)' : 'rgba(248,245,239,0.85)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid var(--line)',
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        background: 'var(--navy)', color: 'rgba(255,255,255,0.85)',
        fontSize: 13, padding: scrolled ? '0' : '8px 0',
        maxHeight: scrolled ? 0 : 32, overflow: 'hidden',
        transition: 'all 0.3s ease',
      }}>
        <div className="container" style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <Phone size={13} />
          <span>Hotlines:</span>
          {HOTLINES.map((number, i) => (
            <strong key={i} style={{ color: 'var(--amber)', fontWeight: 700 }}>{number}</strong>
          ))}
        </div>
      </div>

      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 32px',
      }}>
        <Link to="/"><Logo size={42} /></Link>

        <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <NavLink key={link.to} to={link.to} style={navLinkStyle}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-amber" style={{ padding: '11px 24px', fontSize: 14 }}>
            Get Started
          </Link>
        </nav>

        <button className="mobile-toggle" onClick={() => setOpen(!open)} style={{ display: 'none' }}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu" style={{
          background: 'var(--cream)', borderTop: '1px solid var(--line)',
          padding: '20px 32px 28px', display: 'flex', flexDirection: 'column', gap: 18,
        }}>
          {NAV_LINKS.map(link => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} style={{ fontSize: 16, fontWeight: 600 }}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-amber" style={{ justifyContent: 'center' }}>
            Get Started
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
