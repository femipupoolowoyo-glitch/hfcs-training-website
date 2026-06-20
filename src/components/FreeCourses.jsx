import { MessageCircle, Send, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { SHORT_COURSES } from '../data';

export default function FreeCourses() {
  const [ref, inView] = useReveal();

  return (
    <section id="free-courses" style={{ background: 'var(--navy)', paddingTop: 150, paddingBottom: 100, color: 'white' }}>
      <div className={`container reveal ${inView ? 'in-view' : ''}`} ref={ref}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
          <div className="eyebrow" style={{ color: 'var(--amber)', justifyContent: 'center', marginBottom: 16 }}>
            Track One — Always Free
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 38px)', marginBottom: 16 }}>
            Short, catchy courses on WhatsApp & Telegram
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.7 }}>
            No fees, no friction. Join the group for the course you want and learn directly
            on the platform you already use.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }} id="sc-grid">
          {SHORT_COURSES.map(course => {
            const isDone = course.status === 'completed';
            return (
              <div key={course.id} style={{
                background: 'var(--navy-light)', borderRadius: 18, padding: 26,
                border: '1px solid rgba(255,255,255,0.1)', position: 'relative',
                transition: 'transform 0.25s ease',
              }}
              className="sc-card"
              >
                <div style={{
                  position: 'absolute', top: 20, right: 20,
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontSize: 11.5, fontWeight: 700, letterSpacing: '0.04em',
                  padding: '5px 11px', borderRadius: 999,
                  background: isDone ? 'rgba(70,100,73,0.25)' : 'rgba(201,128,46,0.2)',
                  color: isDone ? '#9BCB9F' : 'var(--amber)',
                }}>
                  {isDone ? <CheckCircle2 size={12} /> : null}
                  {isDone ? 'COMPLETED' : 'COMING SOON'}
                </div>

                {course.platform === 'WhatsApp'
                  ? <MessageCircle size={26} color="var(--amber)" style={{ marginBottom: 16 }} />
                  : <Send size={24} color="var(--amber)" style={{ marginBottom: 16 }} />
                }

                <h4 style={{ fontSize: 17, marginBottom: 14, paddingRight: 70, lineHeight: 1.3 }}>{course.title}</h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: 'rgba(255,255,255,0.65)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Calendar size={14} /> {course.month}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Clock size={14} /> {course.duration} · {course.platform}
                  </span>
                </div>

                {!isDone && (
                  <a href={course.link} className="btn btn-amber" style={{
                    marginTop: 20, width: '100%', padding: '11px 0', fontSize: 13.5,
                  }}>
                    Join {course.platform} Group
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: 13.5, marginTop: 32 }}>
          New courses are added every month — bookmark this page or follow our channels for updates.
        </p>
      </div>

      <style>{`
        .sc-card:hover { transform: translateY(-4px); }
        @media (max-width: 980px) {
          #sc-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          #sc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
