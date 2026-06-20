export default function Logo({ light = false, size = 44 }) {
  const navy = light ? '#FFFFFF' : '#16213D';
  const amber = '#C9802E';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* open book base */}
        <path d="M6 20C6 18 7.5 17 9 17.5L30 24V52L9 46C7.3 45.5 6 43.9 6 42V20Z" fill={navy} />
        <path d="M58 20C58 18 56.5 17 55 17.5L34 24V52L55 46C56.7 45.5 58 43.9 58 42V20Z" fill={navy} />
        <path d="M30 24L32 23L34 24V52L32 53L30 52V24Z" fill={amber} />
        {/* africa-ish silhouette accent on right page */}
        <path
          d="M44 26C45.5 26.5 46.5 28 46.2 30C47.5 31 48 33 47 34.5C48.2 36 47.8 38 46.3 39C46.8 41 45.6 42.8 43.8 43.2C44 44.6 42.8 46 41.2 45.8C40 47 38 46.6 37.4 45C36 45 35.2 43.5 35.6 42.2C34.6 41 34.8 39.2 36 38.3C35.4 37 36 35.4 37.3 34.8C36.8 33.2 37.8 31.5 39.4 31.2C39.2 29.6 40.4 28.2 42 28.3C42.1 27 43 26 44 26Z"
          fill={amber}
          opacity="0.9"
        />
      </svg>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{
          fontFamily: 'Fraunces, serif',
          fontWeight: 700,
          fontSize: size * 0.42,
          color: navy,
          letterSpacing: '0.01em',
        }}>HFCS</div>
        <div style={{
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 600,
          fontSize: size * 0.18,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: light ? 'rgba(255,255,255,0.75)' : '#5A5A56',
        }}>Training Institute</div>
      </div>
    </div>
  );
}
