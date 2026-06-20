export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section style={{
      background: 'var(--navy)', paddingTop: 150, paddingBottom: 64,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: -100, right: -100, width: 320, height: 320,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,128,46,0.2), transparent 70%)',
      }} />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {eyebrow && (
          <div className="eyebrow" style={{ color: 'var(--amber)', marginBottom: 16 }}>{eyebrow}</div>
        )}
        <h1 style={{ fontSize: 'clamp(30px, 4.2vw, 46px)', color: 'white', marginBottom: subtitle ? 14 : 0 }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16.5, maxWidth: 580, lineHeight: 1.7 }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
